"""Repository abstraction so a database backend can replace sample data without touching bot handlers."""

from typing import Optional, Protocol

from bot.data.sample_data import (
    SAMPLE_DESTINATIONS,
    SAMPLE_EXPERIENCES,
    SAMPLE_HOTELS,
    SAMPLE_RESTAURANTS,
    default_contact_info,
)
from bot.models import (
    ContactInfo,
    Destination,
    Hotel,
    Restaurant,
    TravelExperience,
)


class CatalogRepository(Protocol):
    """Interface that any future database repository (PostgreSQL, SQLite, etc.) must implement."""

    async def get_destinations(self) -> list[Destination]:
        ...

    async def get_destination_by_slug(self, slug: str) -> Optional[Destination]:
        ...

    async def get_hotels(self) -> list[Hotel]:
        ...

    async def get_hotel_by_slug(self, slug: str) -> Optional[Hotel]:
        ...

    async def get_restaurants(self) -> list[Restaurant]:
        ...

    async def get_restaurant_by_slug(self, slug: str) -> Optional[Restaurant]:
        ...

    async def get_experiences(self) -> list[TravelExperience]:
        ...

    async def get_experience_by_slug(self, slug: str) -> Optional[TravelExperience]:
        ...

    async def get_contact_info(self) -> ContactInfo:
        ...


class SampleCatalogRepository:
    """In-memory repository backed by static VELLIONA sample data."""

    def __init__(self, website_url: str) -> None:
        self._website_url = website_url

    async def get_destinations(self) -> list[Destination]:
        return list(SAMPLE_DESTINATIONS)

    async def get_destination_by_slug(self, slug: str) -> Optional[Destination]:
        return next((item for item in SAMPLE_DESTINATIONS if item.slug == slug), None)

    async def get_hotels(self) -> list[Hotel]:
        return list(SAMPLE_HOTELS)

    async def get_hotel_by_slug(self, slug: str) -> Optional[Hotel]:
        return next((item for item in SAMPLE_HOTELS if item.slug == slug), None)

    async def get_restaurants(self) -> list[Restaurant]:
        return list(SAMPLE_RESTAURANTS)

    async def get_restaurant_by_slug(self, slug: str) -> Optional[Restaurant]:
        return next((item for item in SAMPLE_RESTAURANTS if item.slug == slug), None)

    async def get_experiences(self) -> list[TravelExperience]:
        return list(SAMPLE_EXPERIENCES)

    async def get_experience_by_slug(self, slug: str) -> Optional[TravelExperience]:
        return next((item for item in SAMPLE_EXPERIENCES if item.slug == slug), None)

    async def get_contact_info(self) -> ContactInfo:
        return default_contact_info(self._website_url)
