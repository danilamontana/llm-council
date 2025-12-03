"""Configuration for the LLM Council."""

import os
from dotenv import load_dotenv

load_dotenv()

# OpenRouter API key
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

# =============================================================================
# TIER CONFIGURATION
# =============================================================================

# Free tier - uses OpenRouter free models (suffix :free)
FREE_COUNCIL_MODELS = [
    "google/gemma-2-9b-it:free",
    "meta-llama/llama-3.2-3b-instruct:free",
    "qwen/qwen-2-7b-instruct:free",
    "mistralai/mistral-7b-instruct:free",
]
FREE_CHAIRMAN_MODEL = "google/gemma-2-9b-it:free"

# Premium tier - uses paid high-quality models
PREMIUM_COUNCIL_MODELS = [
    "openai/gpt-5.1",
    "google/gemini-3-pro-preview",
    "anthropic/claude-sonnet-4.5",
    "x-ai/grok-4",
]
PREMIUM_CHAIRMAN_MODEL = "google/gemini-3-pro-preview"

# Legacy aliases (for backwards compatibility)
COUNCIL_MODELS = PREMIUM_COUNCIL_MODELS
CHAIRMAN_MODEL = PREMIUM_CHAIRMAN_MODEL

# Tier definitions for API
TIERS = {
    "free": {
        "name": "Бесплатный",
        "name_en": "Free",
        "description": "Бесплатные модели с хорошим качеством ответов",
        "description_en": "Free models with good quality responses",
        "council_models": FREE_COUNCIL_MODELS,
        "chairman_model": FREE_CHAIRMAN_MODEL,
        "price": 0,
    },
    "premium": {
        "name": "Премиум",
        "name_en": "Premium",
        "description": "Лучшие модели от OpenAI, Google, Anthropic и xAI",
        "description_en": "Best models from OpenAI, Google, Anthropic and xAI",
        "council_models": PREMIUM_COUNCIL_MODELS,
        "chairman_model": PREMIUM_CHAIRMAN_MODEL,
        "price": 1,  # Indicates paid tier
    },
}

# Default tier for new conversations
DEFAULT_TIER = "free"

# =============================================================================
# API CONFIGURATION
# =============================================================================

# OpenRouter API endpoint
OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions"

# Data directory for conversation storage
DATA_DIR = "data/conversations"
