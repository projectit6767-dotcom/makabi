"""Application factory wiring handlers, menus, and repository injection."""

from typing import Optional

from telegram.ext import Application, ApplicationBuilder, CallbackQueryHandler, CommandHandler

from bot.config import BotConfig
from bot.data.repository import CatalogRepository, SampleCatalogRepository
from bot.handlers.catalog_handlers import (
    destination_detail_handler,
    destinations_menu_handler,
    experience_detail_handler,
    experiences_menu_handler,
    hotel_detail_handler,
    hotels_menu_handler,
    restaurant_detail_handler,
    restaurants_menu_handler,
)
from bot.handlers.menu_handlers import (
    contact_handler,
    main_menu_callback,
    start_command,
)
from bot.keyboards.menus import (
    CB_CONTACT,
    CB_DESTINATIONS,
    CB_EXPERIENCES,
    CB_HOTELS,
    CB_MAIN_MENU,
    CB_RESTAURANTS,
    PREFIX_DESTINATION,
    PREFIX_EXPERIENCE,
    PREFIX_HOTEL,
    PREFIX_RESTAURANT,
)


def create_application(
    config: BotConfig,
    repository: Optional[CatalogRepository] = None,
) -> Application:
    """
    Build and configure the python-telegram-bot Application.

    To connect a real database later, pass any repository implementing CatalogRepository
    without modifying handlers, keyboards, or formatters.
    """
    active_repo = repository or SampleCatalogRepository(website_url=config.website_url)

    application = ApplicationBuilder().token(config.telegram_bot_token).build()
    application.bot_data["config"] = config
    application.bot_data["repository"] = active_repo

    # Slash commands
    application.add_handler(CommandHandler(["start", "menu", "help"], start_command))
    application.add_handler(CommandHandler("destinations", destinations_menu_handler))
    application.add_handler(CommandHandler("hotels", hotels_menu_handler))
    application.add_handler(CommandHandler("restaurants", restaurants_menu_handler))
    application.add_handler(CommandHandler("experiences", experiences_menu_handler))
    application.add_handler(CommandHandler("contact", contact_handler))

    # Main menu section callbacks
    application.add_handler(CallbackQueryHandler(main_menu_callback, pattern=f"^{CB_MAIN_MENU}$"))
    application.add_handler(CallbackQueryHandler(destinations_menu_handler, pattern=f"^{CB_DESTINATIONS}$"))
    application.add_handler(CallbackQueryHandler(hotels_menu_handler, pattern=f"^{CB_HOTELS}$"))
    application.add_handler(CallbackQueryHandler(restaurants_menu_handler, pattern=f"^{CB_RESTAURANTS}$"))
    application.add_handler(CallbackQueryHandler(experiences_menu_handler, pattern=f"^{CB_EXPERIENCES}$"))
    application.add_handler(CallbackQueryHandler(contact_handler, pattern=f"^{CB_CONTACT}$"))

    # Item detail callbacks
    application.add_handler(
        CallbackQueryHandler(destination_detail_handler, pattern=f"^{PREFIX_DESTINATION}")
    )
    application.add_handler(
        CallbackQueryHandler(hotel_detail_handler, pattern=f"^{PREFIX_HOTEL}")
    )
    application.add_handler(
        CallbackQueryHandler(restaurant_detail_handler, pattern=f"^{PREFIX_RESTAURANT}")
    )
    application.add_handler(
        CallbackQueryHandler(experience_detail_handler, pattern=f"^{PREFIX_EXPERIENCE}")
    )

    return application
