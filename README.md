# Kingdom SMP Website

A medieval Minecraft server website with Discord integration for gallery uploads.

## Features

- **Discord Gallery Integration**: Upload images directly from Discord using `/gallery-upload` command
- **Dynamic Gallery**: Gallery automatically updates with images uploaded via Discord
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS

## Setup

### Prerequisites

- Node.js 18+ and npm
- A Discord Bot Token
- A Supabase account and project

### 1. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install Discord bot dependencies
cd ../discord-bot
npm install
```

### 2. Set Up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Run the SQL script in `supabase-setup.sql` in your Supabase SQL Editor:
   - Create the `gallery_items` table
   - Create a storage bucket named `gallery`
   - Set up storage policies (the backend uses service role key, so it can upload automatically)

### 3. Create Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to "Bot" section and create a bot
4. Copy the bot token
5. Go to "OAuth2" > "URL Generator"
   - Select `bot` scope
   - Select `applications.commands` scope
   - Copy the generated URL and open it to invite the bot to your server
6. Copy your Application ID (Client ID) from the "General Information" page

### 4. Configure Environment Variables

Create `.env` files in the root, `backend/`, and `discord-bot/` directories:

**Root `.env` (for frontend):**
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=http://localhost:3001
```

**`backend/.env`:**
```env
PORT=3001
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_KEY=your_supabase_service_role_key
```

**`discord-bot/.env`:**
```env
DISCORD_BOT_TOKEN=your_discord_bot_token
DISCORD_CLIENT_ID=your_discord_client_id
DISCORD_GUILD_ID=your_discord_server_id
API_URL=http://localhost:3001
```

To get your Discord Guild ID:
- Enable Developer Mode in Discord (Settings > Advanced > Developer Mode)
- Right-click your server and select "Copy Server ID"

### 5. Run the Application

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 3 - Discord Bot:**
```bash
cd discord-bot
npm run dev
```

## Usage

### Uploading Images via Discord

1. In your Discord server, use the slash command:
   ```
   /gallery-upload image:<attach image> title:"My Build" description:"A cool build"
   ```

2. The bot will upload the image to Supabase and it will appear on the website gallery automatically.

### Viewing the Gallery

Visit the website and scroll to the Gallery section. Images uploaded via Discord will appear there.

## Project Structure

```
.
├── src/              # Frontend React application
├── backend/          # Express API server
├── discord-bot/      # Discord bot for gallery uploads
└── public/           # Static assets
```

## Deployment

The frontend can be deployed to any static hosting service (Vercel, Netlify, etc.).

For production:
- Deploy the backend to a service like Railway, Render, or Heroku
- Deploy the Discord bot to the same service or a separate one
- Update environment variables in your hosting service
- Update `VITE_API_URL` to point to your production backend URL
