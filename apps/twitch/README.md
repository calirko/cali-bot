# @cali-bot/twitch

Twitch chat bot for the cali-bot monorepo, built with [tmi.js](https://tmijs.com/).

## Setup

1. Copy `.env.example` to `.env` and fill in your credentials:
   ```
   TWITCH_USERNAME=  # Bot account username
   TWITCH_TOKEN=     # OAuth token (format: oauth:xxxxxxxxxx)
   TWITCH_CHANNELS=  # Comma-separated list of channels to join
   ```
   Generate an OAuth token at https://twitchapps.com/tmi/

2. From the repo root, install dependencies:
   ```bash
   yarn install
   ```

## Usage

```bash
# Development (hot reload)
yarn dev:twitch

# Production
yarn twitch
```

## Environment Variables

| Variable           | Required | Description                                       |
| ------------------ | -------- | ------------------------------------------------- |
| `TWITCH_USERNAME`  | Yes      | Twitch username of the bot account                |
| `TWITCH_TOKEN`     | Yes      | OAuth token prefixed with `oauth:`                |
| `TWITCH_CHANNELS`  | Yes      | Comma-separated channel names to join             |
