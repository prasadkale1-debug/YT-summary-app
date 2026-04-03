# YT Summary

A web app that finds the top 10 most engaging YouTube videos on any topic from the past week and generates AI-powered summaries with key takeaways.

## Features

- Search any topic to find trending YouTube videos from the last 7 days
- Videos ranked by engagement (views, likes, comments)
- 10 key takeaways generated from each video's transcript using Claude
- Clean, responsive dark-themed UI

## Setup

### 1. Get API Keys

- **YouTube Data API v3**: Get a key from [Google Cloud Console](https://console.cloud.google.com/apis/library/youtube.googleapis.com)
- **Anthropic API**: Get a key from [Anthropic Console](https://console.anthropic.com/)

### 2. Install & Run

```bash
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
python app.py
```

Open http://localhost:5000 in your browser.

## How It Works

1. Searches YouTube for videos matching your topic published in the last week
2. Ranks results by engagement score (views + likes + comments)
3. Fetches the transcript for each video
4. Sends each transcript to Claude to extract 10 key takeaways
5. Displays results with thumbnails, stats, and summaries
