# @cali-bot/minecraft

Minecraft bot for the cali-bot monorepo, built with [mineflayer](https://github.com/PrismarineJS/mineflayer).

## Setup

1. Copy `.env.example` to `.env` and fill in your credentials:
   ```
   MC_HOST=      # Server address
   MC_PORT=      # Server port (default: 25565)
   MC_USERNAME=  # Bot username or Microsoft account email
   MC_PASSWORD=  # Microsoft account password (leave empty for offline mode)
   ```

2. From the repo root, install dependencies:
   ```bash
   yarn install
   ```

## Usage

```bash
# Development (hot reload)
yarn dev:minecraft

# Production
yarn minecraft
```

## Environment Variables

| Variable      | Required | Description                                      |
| ------------- | -------- | ------------------------------------------------ |
| `MC_HOST`     | Yes      | Minecraft server hostname or IP                  |
| `MC_PORT`     | No       | Server port (default: `25565`)                   |
| `MC_USERNAME` | Yes      | Username (or Microsoft email for online mode)    |
| `MC_PASSWORD` | No       | Microsoft account password (omit for offline)    |
