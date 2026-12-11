# VELLIONA Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **PII Isolation**: `/users/{userId}`, `/partnerInquiries/{inquiryId}`, and `/customerInquiries/{inquiryId}` contain personal data (emails, phone numbers) and must NEVER be readable by unauthenticated users or non-owner ordinary users.
2. **No Self-Assigned Admin Privileges**: Users creating or updating `/users/{userId}` may ONLY set `role: 'traveler'` (never `'admin'`). Admin rights derive strictly from verified `email_verified == true` matching the provisioned admin email or an `/admins/{uid}` record written by an existing admin.
3. **Request-Only Booking Integrity**: On creation of `/bookings/{bookingId}`, `userId` must equal `request.auth.uid`, `status` must equal `'pending'`, `paymentStatus` must equal `'unconfigured_demo'`, and `isRequestOnly` must equal `true`.
4. **Terminal State Locking**: Once a booking moves to `confirmed`, `cancelled`, or `completed`, ordinary users cannot mutate it. Ordinary users may only cancel a `pending` booking (`status: 'cancelled'`, `paymentStatus: 'cancelled'`, updating `updatedAt: request.time`).
5. **Temporal Integrity**: All `createdAt` and `updatedAt` timestamps on write must equal `request.time`, and `createdAt` is immutable on update.
6. **Public Catalog Integrity**: Only verified admins may create, update, or delete `/hotels`, `/restaurants`, `/destinations`, `/testimonials`, and `/platformConfig`.
7. **Zero Query Trust**: `allow list` on `/bookings` enforces `resource.data.userId == request.auth.uid || isVerifiedAdminToken()` with zero `get()`/`exists()` calls.

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Role Escalation**: User creates `/users/{uid}` with `role: 'admin'`.
2. **Cross-User Profile Read**: Signed-in user A reads `/users/{userB}`.
3. **Unverified Admin Email Spoof**: User with unverified token email (`email_verified: false`) attempts admin write on `/hotels`.
4. **Booking Identity Spoof**: Signed-in user A creates `/bookings/b1` with `userId: 'userB'`.
5. **Booking Auto-Confirm Bypass**: User creates `/bookings/b2` with `status: 'confirmed'`.
6. **Booking Payment Bypass**: User creates `/bookings/b3` with `paymentStatus: 'paid'`.
7. **Terminal Booking Mutation**: User attempts to revert a `confirmed` booking back to `pending`.
8. **Shadow Field Injection**: User updates `/users/{uid}` with extra ghost field `isVip: true`.
9. **ID Poisoning**: Write to `/bookings/bad..id$$` or 300-char ID string.
10. **PII Scraping on Inquiries**: Ordinary signed-in user attempts `list` on `/partnerInquiries` or `/customerInquiries`.
11. **Backdated Timestamp**: User creates booking with `createdAt` not matching `request.time`.
12. **Catalog Tampering**: Ordinary signed-in user attempts to update hotel pricing on `/hotels/h1`.
