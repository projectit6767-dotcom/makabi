"""HTML-escaped message formatting helpers for VELLIONA Travel Assistant."""

from html import escape

from bot.models import (
    ContactInfo,
    Destination,
    Hotel,
    Restaurant,
    TravelExperience,
)


def format_welcome_message(user_first_name: str) -> str:
    safe_name = escape(user_first_name.strip() or "Traveler")
    return (
        f"<b>VELLIONA Travel Assistant</b>\n"
        f"<i>\"A World, Beautifully Yours.\"</i>\n\n"
        f"Welcome, {safe_name}.\n"
        f"Discover international destinations, curated hotels, distinguished restaurants, "
        f"and bespoke travel experiences.\n\n"
        f"<i>Sample catalog mode · Static demonstration portfolio</i>\n\n"
        f"Choose an option below:"
    )


def format_destinations_list(destinations: list[Destination]) -> str:
    lines = ["<b>Explore Destinations</b>\n"]
    for idx, dest in enumerate(destinations, start=1):
        lines.append(
            f"{idx}. <b>{escape(dest.name)}</b> ({escape(dest.country)})\n"
            f"   <i>{escape(dest.tagline)}</i>"
        )
    lines.append("\n<i>Select a destination below to view seasonal guidance and highlights.</i>")
    return "\n\n".join(lines)


def format_destination_detail(dest: Destination) -> str:
    highlights_block = "\n".join(f"• {escape(h)}" for h in dest.highlights)
    return (
        f"<b>{escape(dest.name)}</b> — {escape(dest.country)}\n"
        f"<i>{escape(dest.region)} · {escape(dest.category)}</i>\n\n"
        f"{escape(dest.summary)}\n\n"
        f"<b>Best Season:</b> {escape(dest.best_season)}\n\n"
        f"<b>Curated Highlights:</b>\n{highlights_block}\n\n"
        f"<i>Sample destination guide from the VELLIONA portfolio.</i>"
    )


def format_hotels_list(hotels: list[Hotel]) -> str:
    lines = ["<b>Curated Hotels (Sample Portfolio)</b>\n"]
    for idx, hotel in enumerate(hotels, start=1):
        lines.append(
            f"{idx}. <b>{escape(hotel.name)}</b> — {escape(hotel.city)}, {escape(hotel.country)}\n"
            f"   USD ${hotel.base_price_usd}/night · ★ {hotel.rating:.1f} · {escape(hotel.category)}\n"
            f"   <i>{escape(hotel.short_description)}</i>"
        )
    lines.append("\n<i>Sample listings · Select a hotel below for suites and amenities.</i>")
    return "\n\n".join(lines)


def format_hotel_detail(hotel: Hotel) -> str:
    rooms_block = "\n".join(
        f"• {escape(room.name)} ({room.size_sqm} m², up to {room.max_guests} guests, "
        f"{escape(room.bedding)}) — USD ${room.nightly_rate_usd}/night"
        for room in hotel.room_types
    )
    amenities_block = " · ".join(escape(a) for a in hotel.amenities)
    sample_badge = "<i>[Sample Listing · Request Only]</i>\n\n" if hotel.is_sample else ""

    return (
        f"<b>{escape(hotel.name)}</b>\n"
        f"{escape(hotel.city)}, {escape(hotel.country)} · {escape(hotel.category)} · ★ {hotel.rating:.1f}\n"
        f"{sample_badge}"
        f"{escape(hotel.description)}\n\n"
        f"<b>Suites & Sample Nightly Rates:</b>\n{rooms_block}\n\n"
        f"<b>Amenities:</b> {amenities_block}"
    )


def format_restaurants_list(restaurants: list[Restaurant]) -> str:
    lines = ["<b>Distinguished Restaurants (Sample Portfolio)</b>\n"]
    for idx, rest in enumerate(restaurants, start=1):
        lines.append(
            f"{idx}. <b>{escape(rest.name)}</b> — {escape(rest.city)}, {escape(rest.country)}\n"
            f"   {escape(rest.cuisine)} · {escape(rest.price_tier)} (~USD ${rest.average_price_usd}) · ★ {rest.rating:.1f}\n"
            f"   <i>{escape(rest.short_description)}</i>"
        )
    lines.append("\n<i>Sample dining listings · Select a restaurant for seating options.</i>")
    return "\n\n".join(lines)


def format_restaurant_detail(rest: Restaurant) -> str:
    seating_block = "\n".join(f"• {escape(s)}" for s in rest.seating_options)
    sample_badge = "<i>[Sample Listing · Request Only]</i>\n\n" if rest.is_sample else ""

    return (
        f"<b>{escape(rest.name)}</b>\n"
        f"{escape(rest.city)}, {escape(rest.country)} · {escape(rest.cuisine)} · "
        f"{escape(rest.price_tier)} · ★ {rest.rating:.1f}\n"
        f"{sample_badge}"
        f"{escape(rest.description)}\n\n"
        f"<b>Atmosphere:</b> {escape(rest.atmosphere)}\n"
        f"<b>Average Experience:</b> ~USD ${rest.average_price_usd} per guest\n\n"
        f"<b>Seating Options:</b>\n{seating_block}"
    )


def format_experiences_list(experiences: list[TravelExperience]) -> str:
    lines = ["<b>Travel Experiences & Concierge Services</b>\n"]
    for idx, exp in enumerate(experiences, start=1):
        lines.append(
            f"{idx}. <b>{escape(exp.title)}</b> ({escape(exp.category)})\n"
            f"   From USD ${exp.starting_estimate_usd}\n"
            f"   <i>{escape(exp.summary)}</i>"
        )
    lines.append("\n<i>Select an experience below for full service highlights.</i>")
    return "\n\n".join(lines)


def format_experience_detail(exp: TravelExperience) -> str:
    highlights_block = "\n".join(f"• {escape(h)}" for h in exp.highlights)
    return (
        f"<b>{escape(exp.title)}</b>\n"
        f"<i>{escape(exp.category)} · Starting Estimate: USD ${exp.starting_estimate_usd} [Demo]</i>\n\n"
        f"{escape(exp.description)}\n\n"
        f"<b>Included Highlights:</b>\n{highlights_block}"
    )


def format_contact_info(contact: ContactInfo) -> str:
    return (
        f"<b>VELLIONA Contact Information</b>\n\n"
        f"• Concierge Desk: <code>{escape(contact.concierge_email)}</code>\n"
        f"• Traveler Support: <code>{escape(contact.support_email)}</code>\n"
        f"• Hospitality Partners: <code>{escape(contact.partners_email)}</code>\n"
        f"• Official Website: {escape(contact.website_url)}\n\n"
        f"<i>{escape(contact.note)}</i>"
    )
