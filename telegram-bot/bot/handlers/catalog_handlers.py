"""Navigation and detail handlers for Destinations, Hotels, Restaurants, and Travel Experiences."""

from telegram import Update
from telegram.ext import ContextTypes

from bot.formatters.messages import (
    format_destination_detail,
    format_destinations_list,
    format_experience_detail,
    format_experiences_list,
    format_hotel_detail,
    format_hotels_list,
    format_restaurant_detail,
    format_restaurants_list,
)
from bot.handlers.menu_handlers import get_config, get_repository, safe_edit_or_reply
from bot.keyboards.menus import (
    PREFIX_DESTINATION,
    PREFIX_EXPERIENCE,
    PREFIX_HOTEL,
    PREFIX_RESTAURANT,
    destination_detail_keyboard,
    destinations_list_keyboard,
    experience_detail_keyboard,
    experiences_list_keyboard,
    hotel_detail_keyboard,
    hotels_list_keyboard,
    main_menu_keyboard,
    restaurant_detail_keyboard,
    restaurants_list_keyboard,
)


async def destinations_menu_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    config = get_config(context)
    repo = get_repository(context)
    destinations = await repo.get_destinations()

    await safe_edit_or_reply(
        update,
        text=format_destinations_list(destinations),
        reply_markup=destinations_list_keyboard(destinations, config.website_url),
    )


async def destination_detail_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    query = update.callback_query
    if not query or not query.data:
        return

    config = get_config(context)
    repo = get_repository(context)
    slug = query.data.removeprefix(PREFIX_DESTINATION)
    destination = await repo.get_destination_by_slug(slug)

    if destination is None:
        await safe_edit_or_reply(
            update,
            text="Destination not found. Returning to Destinations.",
            reply_markup=main_menu_keyboard(config.website_url),
        )
        return

    await safe_edit_or_reply(
        update,
        text=format_destination_detail(destination),
        reply_markup=destination_detail_keyboard(destination.slug, config.website_url),
    )


async def hotels_menu_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    config = get_config(context)
    repo = get_repository(context)
    hotels = await repo.get_hotels()

    await safe_edit_or_reply(
        update,
        text=format_hotels_list(hotels),
        reply_markup=hotels_list_keyboard(hotels, config.website_url),
    )


async def hotel_detail_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    query = update.callback_query
    if not query or not query.data:
        return

    config = get_config(context)
    repo = get_repository(context)
    slug = query.data.removeprefix(PREFIX_HOTEL)
    hotel = await repo.get_hotel_by_slug(slug)

    if hotel is None:
        await safe_edit_or_reply(
            update,
            text="Hotel not found. Returning to Main Menu.",
            reply_markup=main_menu_keyboard(config.website_url),
        )
        return

    await safe_edit_or_reply(
        update,
        text=format_hotel_detail(hotel),
        reply_markup=hotel_detail_keyboard(hotel.slug, config.website_url),
    )


async def restaurants_menu_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    config = get_config(context)
    repo = get_repository(context)
    restaurants = await repo.get_restaurants()

    await safe_edit_or_reply(
        update,
        text=format_restaurants_list(restaurants),
        reply_markup=restaurants_list_keyboard(restaurants, config.website_url),
    )


async def restaurant_detail_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    query = update.callback_query
    if not query or not query.data:
        return

    config = get_config(context)
    repo = get_repository(context)
    slug = query.data.removeprefix(PREFIX_RESTAURANT)
    restaurant = await repo.get_restaurant_by_slug(slug)

    if restaurant is None:
        await safe_edit_or_reply(
            update,
            text="Restaurant not found. Returning to Main Menu.",
            reply_markup=main_menu_keyboard(config.website_url),
        )
        return

    await safe_edit_or_reply(
        update,
        text=format_restaurant_detail(restaurant),
        reply_markup=restaurant_detail_keyboard(restaurant.slug, config.website_url),
    )


async def experiences_menu_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    config = get_config(context)
    repo = get_repository(context)
    experiences = await repo.get_experiences()

    await safe_edit_or_reply(
        update,
        text=format_experiences_list(experiences),
        reply_markup=experiences_list_keyboard(experiences, config.website_url),
    )


async def experience_detail_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    query = update.callback_query
    if not query or not query.data:
        return

    config = get_config(context)
    repo = get_repository(context)
    slug = query.data.removeprefix(PREFIX_EXPERIENCE)
    experience = await repo.get_experience_by_slug(slug)

    if experience is None:
        await safe_edit_or_reply(
            update,
            text="Experience not found. Returning to Main Menu.",
            reply_markup=main_menu_keyboard(config.website_url),
        )
        return

    await safe_edit_or_reply(
        update,
        text=format_experience_detail(experience),
        reply_markup=experience_detail_keyboard(config.website_url),
    )
