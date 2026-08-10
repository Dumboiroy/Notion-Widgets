# Notion Week Number Widget

A beautiful, live-updating widget that displays the "Week Number" from your Notion database in a large, elegant card format. Perfect for embedding back into Notion!

## ✨ Features

- 🎯 Fetches data from a single-row Notion database
- 📊 Displays "Week Number" in a large, beautiful card
- 🔄 Auto-refreshes every 30 seconds
- 🎨 Gorgeous gradient background with smooth animations
- 📱 Fully responsive design
- ⚡ Built with Next.js 14 and TypeScript

## 🚀 Setup Instructions

### Step 1: Create a Notion Integration

1. Go to [https://www.notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click **"+ New integration"**
3. Give it a name (e.g., "Week Widget")
4. Select the workspace where your database lives
5. Click **Submit**
6. Copy the **![1786374658274](image/README/1786374658274.png)Internal Integration Token** (starts with `secret_`)

### Step 2: Share Your Database with the Integration

1. Open your Notion database
2. Click the **"..."** menu in the top right
3. Scroll down and click **"Add connections"**
4. Find and select your integration
5. Click **"Confirm"**

### Step 3: Get Your Database ID

Your database ID is in the URL when you open the database:

```
https://www.notion.so/myworkspace/a8aec43384f447ed84390e8e42c2e089?v=...
                                  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                                  This is your DATABASE_ID
```

### Step 4: Configure Environment Variables

1. Copy the example environment file:

   ```bash
   cp .env.local.example .env.local
   ```

2. Edit `.env.local` and add your credentials:
   ```env
   NOTION_API_KEY=secret_your_token_here
   NOTION_DATABASE_ID=your_database_id_here
   ```

### Step 5: Install Dependencies

```bash
npm install
```

### Step 6: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your widget!

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add your environment variables:
   - `NOTION_API_KEY`
   - `NOTION_DATABASE_ID`
5. Deploy!

### Other Platforms

You can also deploy to:

- **Netlify**: Add build command `npm run build` and publish directory `.next`
- **Railway**: Supports Next.js out of the box
- **Render**: Use Next.js starter template

## 🎨 Embedding in Notion

Once deployed:

1. Copy your deployed URL (e.g., `https://your-app.vercel.app`)
2. In Notion, type `/embed`
3. Paste your URL
4. Adjust the size as needed
5. Enjoy your beautiful live widget! 🎉

## 🎯 Database Requirements

Your Notion database should have:

- At least 1 row of data
- A property called **"Week Number"** (can be Number, Text, Title, or Select type)

## 📅 Weekly Page Creation

This is how I get Notion to add a new page each week, from one date to another date:

![Per-week auto page](./image/README/per-week-auto-page.png)

## 🔧 Customization

### Change Colors

Edit [app/page.module.css](app/page.module.css):

- Background gradient: Line 7
- Card text color: Line 41

### Change Refresh Interval

Edit [app/page.tsx](app/page.tsx):

- Line 39: Change `30000` (milliseconds) to your preferred interval

### Change Card Size

Edit [app/page.module.css](app/page.module.css):

- Adjust padding: Line 13
- Adjust font size: Line 38

## 📝 Troubleshooting

### "Database ID not configured"

Make sure your `.env.local` file exists and has the correct `NOTION_DATABASE_ID`

### "No data found in database"

Ensure your database has at least 1 row

### "Failed to fetch data"

- Check that you've shared the database with your integration
- Verify your `NOTION_API_KEY` is correct
- Make sure the property name is exactly "Week Number"

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Notion API** - Official Notion client
- **CSS Modules** - Scoped styling

## 📄 License

MIT - Feel free to use this for your own projects!

---

Made with ❤️ for seamless Notion integration
