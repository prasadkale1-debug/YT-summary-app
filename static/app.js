const form = document.getElementById("search-form");
const input = document.getElementById("topic-input");
const btn = document.getElementById("search-btn");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const results = document.getElementById("results");
const heading = document.getElementById("results-heading");
const videoList = document.getElementById("video-list");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const topic = input.value.trim();
    if (!topic) return;

    // Reset UI
    errorDiv.classList.add("hidden");
    results.classList.add("hidden");
    loading.classList.remove("hidden");
    btn.disabled = true;

    try {
        const response = await fetch("/api/summarize", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ topic }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        renderResults(data);
    } catch (err) {
        errorDiv.textContent = err.message;
        errorDiv.classList.remove("hidden");
    } finally {
        loading.classList.add("hidden");
        btn.disabled = false;
    }
});

function renderResults(data) {
    heading.textContent = `Top ${data.videos.length} videos for "${data.topic}" (past week)`;
    videoList.innerHTML = "";

    data.videos.forEach((video, index) => {
        const card = document.createElement("div");
        card.className = "video-card";

        const summaryHtml = formatSummary(video.summary);
        const sourceLabel = video.source === "transcript"
            ? "Based on transcript"
            : "Based on description (transcript unavailable)";

        card.innerHTML = `
            <div class="video-header">
                <div class="video-thumbnail">
                    <a href="${escapeHtml(video.url)}" target="_blank" rel="noopener">
                        <img src="${escapeHtml(video.thumbnail)}" alt="${escapeHtml(video.title)}" loading="lazy">
                    </a>
                    <div class="rank-badge">#${video.rank}</div>
                </div>
                <div class="video-info">
                    <div class="video-title">
                        <a href="${escapeHtml(video.url)}" target="_blank" rel="noopener">
                            ${escapeHtml(video.title)}
                        </a>
                    </div>
                    <div class="video-channel">${escapeHtml(video.channel)}</div>
                    <div class="video-stats">
                        <span>${formatNumber(video.view_count)} views</span>
                        <span>${formatNumber(video.like_count)} likes</span>
                        <span>${formatNumber(video.comment_count)} comments</span>
                    </div>
                    <div class="rank-reason">
                        <span class="rank-label">Ranked #${video.rank}</span>
                        <span class="rank-detail">${escapeHtml(video.rank_reason)}</span>
                        <div class="engagement-bar">
                            <div class="engagement-fill" style="width: ${video.engagement_pct}%"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="video-summary">
                <div class="summary-header">
                    <span class="summary-title">Key Takeaways</span>
                    <span class="summary-source ${video.source}">${sourceLabel}</span>
                </div>
                ${summaryHtml}
            </div>
        `;

        videoList.appendChild(card);
    });

    results.classList.remove("hidden");
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function formatSummary(text) {
    // Parse numbered list items into styled HTML
    const lines = text.split("\n").filter((l) => l.trim());
    const items = [];
    for (const line of lines) {
        const match = line.match(/^\s*(\d+)\.\s*(.*)/);
        if (match) {
            items.push(`<li>${escapeHtml(match[2])}</li>`);
        }
    }
    if (items.length > 0) {
        return `<ol class="takeaway-list">${items.join("")}</ol>`;
    }
    return `<p>${escapeHtml(text)}</p>`;
}

function formatNumber(num) {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
    return num.toString();
}
