"""Configuration loader for the VELLIONA Telegram bot."""

from dataclasses import dataclass
import os
from dotenv import load_dotenv


@dataclass(frozen=True)
class BotConfig:
    """Runtime settings loaded strictly from environment variables."""

    telegram_bot_token: str
    website_url: str
    brand_name: str = "VELLIONA"
    brand_slogan: str = "A World, Beautifully Yours."
    bot_title: str = "VELLIONA Travel Assistant"

    @classmethod
    def from_env(cls) -> "BotConfig":
        load_dotenv()
        token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
        if not token or token == "your_telegram_bot_token_here":
            raise RuntimeError(
                "TELEGRAM_BOT_TOKEN is not set. Copy .env.example to .env and set your BotFather token."
            )

        website_url = (
            os.environ.get("VELLIONA_WEBSITE_URL", "https://velliona.example")
            .strip()
            .rstrip("/")
        )
        return cls(
            telegram_bot_token=token,
            website_url=website_url,
        )
