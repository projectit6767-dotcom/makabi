"""Domain models shared across sample data, repository abstractions, and bot handlers."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Destination:
    slug: str
    name: str
    country: str
    region: str
    category: str
    tagline: str
    summary: str
    best_season: str
    highlights: tuple[str, ...]


@dataclass(frozen=True)
class RoomOption:
    name: str
    size_sqm: int
    max_guests: int
    nightly_rate_usd: int
    bedding: str


@dataclass(frozen=True)
class Hotel:
    slug: str
    name: str
    city: str
    country: str
    region: str
    category: str
    rating: float
    base_price_usd: int
    short_description: str
    description: str
    amenities: tuple[str, ...]
    room_types: tuple[RoomOption, ...]
    is_sample: bool = True


@dataclass(frozen=True)
class Restaurant:
    slug: str
    name: str
    city: str
    country: str
    cuisine: str
    price_tier: str
    average_price_usd: int
    rating: float
    atmosphere: str
    short_description: str
    description: str
    seating_options: tuple[str, ...]
    is_sample: bool = True


@dataclass(frozen=True)
class TravelExperience:
    slug: str
    title: str
    category: str
    starting_estimate_usd: int
    summary: str
    description: str
    highlights: tuple[str, ...]


@dataclass(frozen=True)
class ContactInfo:
    concierge_email: str
    support_email: str
    partners_email: str
    website_url: str
    note: str
