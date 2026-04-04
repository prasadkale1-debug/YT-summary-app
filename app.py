import os
import time
from datetime import datetime, timedelta, timezone

import anthropic
from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request
from googleapiclient.discovery import build
from youtube_transcript_api import YouTubeTranscriptApi

load_dotenv()

app = Flask(__name__)

YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY")
ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY")


def search_youtube_videos(topic, max_results=10):
    """Search YouTube for the most engaging videos on a topic from the last week."""
    youtube = build("youtube", "v3", developerKey=YOUTUBE_API_KEY)

    one_week_ago = (datetime.now(timezone.utc) - timedelta(days=7)).isoformat()

    search_response = (
        youtube.search()
        .list(
            q=topic,
            part="id,snippet",
            type="video",
            order="viewCount",
            publishedAfter=one_week_ago,
            maxResults=max_results,
            relevanceLanguage="en",
        )
        .execute()
    )

    video_ids = [item["id"]["videoId"] for item in search_response.get("items", [])]
    if not video_ids:
        return []

    # Fetch detailed stats for engagement ranking
    stats_response = (
        youtube.videos()
        .list(part="snippet,statistics,contentDetails", id=",".join(video_ids))
        .execute()
    )

    videos = []
    for item in stats_response.get("items", []):
        stats = item.get("statistics", {})
        view_count = int(stats.get("viewCount", 0))
        like_count = int(stats.get("likeCount", 0))
        comment_count = int(stats.get("commentCount", 0))

        videos.append(
            {
                "video_id": item["id"],
                "title": item["snippet"]["title"],
                "channel": item["snippet"]["channelTitle"],
                "published_at": item["snippet"]["publishedAt"],
                "thumbnail": item["snippet"]["thumbnails"]["high"]["url"],
                "url": f"https://www.youtube.com/watch?v={item['id']}",
                "view_count": view_count,
                "like_count": like_count,
                "comment_count": comment_count,
                "engagement_score": view_count + (like_count * 5) + (comment_count * 10),
            }
        )

    # Sort by engagement score and return top results
    videos.sort(key=lambda v: v["engagement_score"], reverse=True)
    videos = videos[:max_results]

    # Add rank and ranking reason
    if videos:
        top_score = videos[0]["engagement_score"]
        for i, video in enumerate(videos):
            video["rank"] = i + 1
            # Determine what drives this video's ranking
            factors = []
            if video["view_count"] >= 100000:
                factors.append(f"{video['view_count']:,} views")
            elif video["view_count"] >= 10000:
                factors.append(f"{video['view_count']:,} views")
            if video["like_count"] >= 1000:
                factors.append(f"high likes ({video['like_count']:,})")
            if video["comment_count"] >= 100:
                factors.append(f"active discussion ({video['comment_count']:,} comments)")
            if not factors:
                factors.append(f"{video['view_count']:,} views")
            video["rank_reason"] = ", ".join(factors)
            video["engagement_pct"] = round(
                (video["engagement_score"] / top_score) * 100
            ) if top_score > 0 else 0

    return videos


def get_transcript(video_id):
    """Fetch the transcript for a YouTube video, with fallback to translation."""
    api = YouTubeTranscriptApi()
    try:
        # First try English directly
        transcript = api.fetch(video_id, languages=["en"])
        return " ".join(snippet.text for snippet in transcript)
    except Exception:
        pass

    try:
        # List available transcripts and try to translate to English
        transcript_list = api.list(video_id)
        for t in transcript_list:
            if t.is_translatable and "en" in [lang.language_code for lang in t.translation_languages]:
                translated = t.translate("en").fetch()
                return " ".join(snippet.text for snippet in translated)
        # If no translatable, just use whatever is available
        for t in transcript_list:
            fetched = t.fetch()
            return " ".join(snippet.text for snippet in fetched)
    except Exception as e:
        print(f"Transcript error for {video_id}: {e}")
        return None


def summarize_with_claude(title, channel, transcript):
    """Use Claude to generate a 10-line summary of key takeaways."""
    client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)

    # Truncate very long transcripts to stay within token limits
    max_chars = 30000
    if len(transcript) > max_chars:
        transcript = transcript[:max_chars] + "\n[transcript truncated]"

    message = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=1024,
        messages=[
            {
                "role": "user",
                "content": (
                    f'Video: "{title}" by {channel}\n\n'
                    f"Transcript:\n{transcript}\n\n"
                    "Provide exactly 10 key takeaways from this video as a numbered list. "
                    "Each takeaway should be a single concise sentence capturing an important "
                    "insight, fact, or argument from the video. Focus on the most valuable and "
                    "actionable points."
                ),
            }
        ],
    )
    return message.content[0].text


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/summarize", methods=["POST"])
def summarize():
    data = request.get_json()
    topic = data.get("topic", "").strip()
    if not topic:
        return jsonify({"error": "Please provide a topic"}), 400

    if not YOUTUBE_API_KEY or not ANTHROPIC_API_KEY:
        return jsonify({"error": "API keys not configured. See .env.example"}), 500

    try:
        videos = search_youtube_videos(topic)
    except Exception as e:
        return jsonify({"error": f"YouTube search failed: {e}"}), 500

    if not videos:
        return jsonify({"error": f"No recent videos found for '{topic}'"}), 404

    results = []
    for i, video in enumerate(videos):
        if i > 0:
            time.sleep(1.5)  # Delay between requests to avoid YouTube IP blocking
        transcript = get_transcript(video["video_id"])
        if transcript:
            try:
                summary = summarize_with_claude(
                    video["title"], video["channel"], transcript
                )
            except Exception as e:
                summary = f"Summary generation failed: {e}"
        else:
            summary = "Transcript not available for this video."

        results.append(
            {
                "title": video["title"],
                "channel": video["channel"],
                "url": video["url"],
                "thumbnail": video["thumbnail"],
                "published_at": video["published_at"],
                "view_count": video["view_count"],
                "like_count": video["like_count"],
                "comment_count": video["comment_count"],
                "rank": video["rank"],
                "rank_reason": video["rank_reason"],
                "engagement_pct": video["engagement_pct"],
                "summary": summary,
            }
        )

    return jsonify({"topic": topic, "videos": results})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
