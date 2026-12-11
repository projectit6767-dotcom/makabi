"""Entry point for running the VELLIONA Telegram bot locally via polling."""

import logging

from telegram import Update

from bot.app import create_application
from bot.config import BotConfig


def main() -> None:
    logging.basicConfig(
        format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
        level=logging.INFO,
    )
    config = BotConfig.from_env()
    application = create_application(config)
    logging.info("Starting %s...", config.bot_title)
    application.run_polling(allowed_updates=Update.ALL_TYPES)


if __name__ == "__main__":
    main()
