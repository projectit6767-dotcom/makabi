"""Inline keyboard markup builders and callback constants for VELLIONA navigation."""

from telegram import InlineKeyboardButton, InlineKeyboardMarkup

from bot.models import Destination, Hotel, Restaurant, TravelExperience

# Callback data constants
CB_MAIN_MENU = "menu:main"
CB_DESTINATIONS = "menu:destinations"
CB_HOTELS = "menu:hotels"
CB_RESTAURANTS = "menu:restaurants"
CB_EXPERIENCES = "menu:experiences"
CB_CONTACT = "menu:contact"

PREFIX_DESTINATION = "dest:"
PREFIX_HOTEL = "hotel:"
PREFIX_RESTAURANT = "rest:"
PREFIX_EXPERIENCE = "exp:"


def main_menu_keyboard(website_url: str) -> InlineKeyboardMarkup:
    """Main inline navigation menu displayed after /start or returning home."""
    return InlineKeyboardMarkup(
        [
            [InlineKeyboardButton("Explore Destinations", callback_data=CB_DESTINATIONS)],
            [
                InlineKeyboardButton("Hotels", callback_data=CB_HOTELS),
                InlineKeyboardButton("Restaurants", callback_data=CB_RESTAURANTS),
            ],
            [InlineKeyboardButton("Travel Experiences", callback_data=CB_EXPERIENCES)],
            [InlineKeyboardButton("Contact Information", callback_data=CB_CONTACT)],
            [InlineKeyboardButton("Open VELLIONA Website", url=website_url)],
        ]
    )


def destinations_list_keyboard(
    destinations: list[Destination], website_url: str
) -> InlineKeyboardMarkup:
    rows = [
        [
            InlineKeyboardButton(
                f"{item.name} · {item.country}",
                callback_data=f"{PREFIX_DESTINATION}{item.slug}"[:64],
            )
        ]
        for item in destinations
    ]
    rows.append([InlineKeyboardButton("Browse All on Website", url=f"{website_url}/destinations")])
    rows.append([InlineKeyboardButton("← Back to Main Menu", callback_data=CB_MAIN_MENU)])
    return InlineKeyboardMarkup(rows)


def destination_detail_keyboard(slug: str, website_url: str) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        [
            [InlineKeyboardButton("View Guide on Website", url=f"{website_url}/destinations/{slug}")],
            [
                InlineKeyboardButton("← Back to Destinations", callback_data=CB_DESTINATIONS),
                InlineKeyboardButton("⌂ Main Menu", callback_data=CB_MAIN_MENU),
            ],
        ]
    )


def hotels_list_keyboard(hotels: list[Hotel], website_url: str) -> InlineKeyboardMarkup:
    rows = [
        [
            InlineKeyboardButton(
                f"{hotel.name} · ${hotel.base_price_usd}/night",
                callback_data=f"{PREFIX_HOTEL}{hotel.slug}"[:64],
            )
        ]
        for hotel in hotels
    ]
    rows.append([InlineKeyboardButton("Browse Hotels on Website", url=f"{website_url}/hotels")])
    rows.append([InlineKeyboardButton("← Back to Main Menu", callback_data=CB_MAIN_MENU)])
    return InlineKeyboardMarkup(rows)


def hotel_detail_keyboard(slug: str, website_url: str) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        [
            [InlineKeyboardButton("Request Stay on Website", url=f"{website_url}/hotels/{slug}")],
            [
                InlineKeyboardButton("← Back to Hotels", callback_data=CB_HOTELS),
                InlineKeyboardButton("⌂ Main Menu", callback_data=CB_MAIN_MENU),
            ],
        ]
    )


def restaurants_list_keyboard(
    restaurants: list[Restaurant], website_url: str
) -> InlineKeyboardMarkup:
    rows = [
        [
            InlineKeyboardButton(
                f"{rest.name} · {rest.city}",
                callback_data=f"{PREFIX_RESTAURANT}{rest.slug}"[:64],
            )
        ]
        for rest in restaurants
    ]
    rows.append(
        [InlineKeyboardButton("Browse Restaurants on Website", url=f"{website_url}/restaurants")]
    )
    rows.append([InlineKeyboardButton("← Back to Main Menu", callback_data=CB_MAIN_MENU)])
    return InlineKeyboardMarkup(rows)


def restaurant_detail_keyboard(slug: str, website_url: str) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        [
            [InlineKeyboardButton("Request Table on Website", url=f"{website_url}/restaurants/{slug}")],
            [
                InlineKeyboardButton("← Back to Restaurants", callback_data=CB_RESTAURANTS),
                InlineKeyboardButton("⌂ Main Menu", callback_data=CB_MAIN_MENU),
            ],
        ]
    )


def experiences_list_keyboard(
    experiences: list[TravelExperience], website_url: str
) -> InlineKeyboardMarkup:
    rows = [
        [
            InlineKeyboardButton(
                f"{exp.title} (from ${exp.starting_estimate_usd})",
                callback_data=f"{PREFIX_EXPERIENCE}{exp.slug}"[:64],
            )
        ]
        for exp in experiences
    ]
    rows.append(
        [InlineKeyboardButton("All Travel Experiences on Web", url=f"{website_url}/experiences")]
    )
    rows.append([InlineKeyboardButton("← Back to Main Menu", callback_data=CB_MAIN_MENU)])
    return InlineKeyboardMarkup(rows)


def experience_detail_keyboard(website_url: str) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        [
            [InlineKeyboardButton("Request Service on Website", url=f"{website_url}/experiences")],
            [
                InlineKeyboardButton("← Back to Experiences", callback_data=CB_EXPERIENCES),
                InlineKeyboardButton("⌂ Main Menu", callback_data=CB_MAIN_MENU),
            ],
        ]
    )


def contact_keyboard(website_url: str) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        [
            [InlineKeyboardButton("Open Contact Page on Website", url=f"{website_url}/contact")],
            [InlineKeyboardButton("← Back to Main Menu", callback_data=CB_MAIN_MENU)],
        ]
    )
