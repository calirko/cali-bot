# @cali-bot/discord

Discord bot for the cali-bot monorepo, built with [discord.js](https://discord.js.org/).

## Setup

1. Copy `.env.example` to `.env` and fill in your credentials:
   ```
   DISCORD_TOKEN=      # Bot token from Discord Developer Portal
   DISCORD_CLIENT_ID=  # Application ID
   DISCORD_GUILD_ID=   # Guild ID for guild-scoped commands (optional)
   ```

2. From the repo root, install dependencies:
   ```bash
   yarn install
   ```

## Usage

```bash
# Development (hot reload)
yarn dev:discord

# Production
yarn discord
```

## Environment Variables

| Variable           | Required | Description                              |
| ------------------ | -------- | ---------------------------------------- |
| `DISCORD_TOKEN`    | Yes      | Bot token from Discord Developer Portal  |
| `DISCORD_CLIENT_ID`| Yes      | Application/Client ID                    |
| `DISCORD_GUILD_ID` | No       | Guild ID for dev guild-scoped commands   |
