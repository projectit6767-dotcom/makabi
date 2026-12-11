"""Shared handler utilities and main menu / contact navigation handlers."""

from telegram import InlineKeyboardMarkup, Update
from telegram.error import BadRequest
from telegram.ext import ContextTypes

from bot.config import BotConfig
from bot.data.repository import CatalogRepository
from bot.formatters.messages import (
    format_contact_info,
    format_welcome_message,
)
from bot.keyboards.menus import (
    contact_keyboard,
    main_menu_keyboard,
)


def get_config(context: ContextTypes.DEFAULT_TYPE) -> BotConfig:
    return context.application.bot_data["config"]


def get_repository(context: ContextTypes.DEFAULT_TYPE) -> CatalogRepository:
    return context.application.bot_data["repository"]


async def safe_edit_or_reply(
    update: Update,
    text: str,
    reply_markup: InlineKeyboardMarkup,
) -> None:
    """Edit the existing inline message on callback taps, or send a new message for commands."""
    if update.callback_query:
        query = update.callback_query
        await query.answer()
        try:
            await query.edit_message_text(
                text=text,
                parse_mode="HTML",
                disable_web_page_preview=True,
                reply_markup=reply_markup,
            )
        except BadRequest as exc:
            if "message is not modified" not in str(exc).lower():
                raise
        return

    if update.effective_message:
        await update.effective_message.reply_text(
            text=text,
            parse_mode="HTML",
            disable_web_page_preview=True,
            reply_markup=reply_markup,
        )


async def start_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Handle /start, /menu, and /help commands with welcome text and inline main menu."""
    config = get_config(context)
    user = update.effective_user
    first_name = user.first_name if user and user.first_name else "Traveler"

    await safe_edit_or_reply(
        update,
        text=format_welcome_message(first_name),
        reply_markup=main_menu_keyboard(config.website_url),
    )


async def main_menu_callback(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Return the user smoothly to the VELLIONA main menu."""
    await start_command(update, context)


async def contact_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Show VELLIONA contact emails, website link, and back button."""
    config = get_config(context)
    repo = get_repository(context)
    contact = await repo.get_contact_info()

    await safe_edit_or_reply(
        update,
        text=format_contact_info(contact),
        reply_markup=contact_keyboard(config.website_url),
    )
