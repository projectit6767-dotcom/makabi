import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');

describe('Firestore Security Rules & Blueprint Invariants', () => {
  const rules = fs.readFileSync(rulesPath, 'utf-8');
  const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf-8'));

  it('enforces global default-deny catch-all and rules_version 2', () => {
    expect(rules).toContain("rules_version = '2';");
    expect(rules).toContain('match /{document=**}');
    expect(rules).toContain('allow read, write: if false;');
  });

  it('covers every collection in firebase-blueprint.json', () => {
    const collections = Object.keys(blueprint.firestore).map((p) => p.split('/')[1]);
    for (const col of collections) {
      expect(rules).toContain(`match /${col}/`);
    }
  });

  it('blocks role escalation, unverified admin spoofing, and auto-confirmed bookings', () => {
    expect(rules).toContain("request.auth.token.email_verified == true");
    expect(rules).toContain("incoming().role == 'traveler'");
    expect(rules).toContain("incoming().status == 'pending'");
    expect(rules).toContain("incoming().paymentStatus == 'unconfigured_demo'");
    expect(rules).toContain('data.isRequestOnly == true');
  });

  it('enforces PII isolation on users, partnerInquiries, and customerInquiries', () => {
    expect(rules).toMatch(/match \/users\/\{userId\}[\s\S]*allow list: if isVerifiedAdminToken\(\);/);
    expect(rules).toMatch(/match \/partnerInquiries\/\{inquiryId\}[\s\S]*allow get: if isValidId\(inquiryId\) && isAdmin\(\);/);
    expect(rules).toMatch(/match \/customerInquiries\/\{inquiryId\}[\s\S]*allow get: if isValidId\(inquiryId\) && isAdmin\(\);/);
  });

  it('validates experiences collection and platformConfig catalogSeeded flag', () => {
    expect(rules).toContain('function isValidExperience(data)');
    expect(rules).toContain('match /experiences/{experienceId}');
    expect(rules).toContain("'catalogSeeded'");
    expect(rules).toContain("['en', 'ru', 'uz', 'es', 'fr', 'ar', 'zh']");
    expect(blueprint.entities.UserProfile.properties.preferredLanguage.enum).toEqual([
      'en',
      'ru',
      'uz',
      'es',
      'fr',
      'ar',
      'zh',
    ]);
  });
});

