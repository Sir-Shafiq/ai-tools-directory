/* =========================================================
   AI TOOLS DATA — Yahan apne tools add/remove karein
   Har tool: { name, desc, url, category, icon, badge }
   ========================================================= */
const TOOLS = [
  // ===== WRITING =====
  { name: "ChatGPT", desc: "AI assistant for writing, research, coding and almost any task.", url: "https://chat.openai.com", category: "Writing", icon: "💬", badge: "Free" },
  { name: "Gemini", desc: "Google's AI assistant with deep Google Search integration.", url: "https://gemini.google.com", category: "Writing", icon: "✨", badge: "Free" },
  { name: "Claude", desc: "Thoughtful AI assistant great for long-form writing and analysis.", url: "https://claude.ai", category: "Writing", icon: "🧠", badge: "Free" },
  { name: "Grammarly", desc: "Grammar, spelling and tone checker for flawless writing.", url: "https://www.grammarly.com", category: "Writing", icon: "✍️", badge: "Freemium" },
  { name: "QuillBot", desc: "Paraphrasing, summarizing and citation generator.", url: "https://quillbot.com", category: "Writing", icon: "🪶", badge: "Freemium" },
  { name: "Copy.ai", desc: "Marketing copy, emails and social posts in seconds.", url: "https://www.copy.ai", category: "Writing", icon: "📋", badge: "Freemium" },
  { name: "Writesonic", desc: "SEO articles, blogs and ads written by AI.", url: "https://writesonic.com", category: "Writing", icon: "📝", badge: "Freemium" },

  // ===== IMAGE =====
  { name: "Canva AI", desc: "Design anything with Magic Write, Magic Edit and AI templates.", url: "https://www.canva.com", category: "Image", icon: "🎨", badge: "Freemium" },
  { name: "Leonardo AI", desc: "Stunning AI image generation with fine control.", url: "https://leonardo.ai", category: "Image", icon: "🖼️", badge: "Freemium" },
  { name: "Microsoft Designer", desc: "Free AI graphics, logos and social images.", url: "https://designer.microsoft.com", category: "Image", icon: "🪄", badge: "Free" },
  { name: "Remove.bg", desc: "Remove image backgrounds instantly with one click.", url: "https://www.remove.bg", category: "Image", icon: "✂️", badge: "Free" },
  { name: "PhotoRoom", desc: "Product photos with AI backgrounds and shadows.", url: "https://www.photoroom.com", category: "Image", icon: "📸", badge: "Freemium" },
  { name: "Playground", desc: "AI art generator with powerful style controls.", url: "https://playground.com", category: "Image", icon: "🖌️", badge: "Freemium" },
  { name: "Adobe Firefly", desc: "Commercial-safe AI images from Adobe.", url: "https://firefly.adobe.com", category: "Image", icon: "🔥", badge: "Freemium" },

  // ===== VIDEO =====
  { name: "CapCut", desc: "AI video editor with auto-captions and effects.", url: "https://www.capcut.com", category: "Video", icon: "🎬", badge: "Freemium" },
  { name: "Synthesia", desc: "Create AI presenter videos with avatars — no camera needed.", url: "https://www.synthesia.io", category: "Video", icon: "🧑‍💼", badge: "Freemium" },
  { name: "HeyGen", desc: "AI avatar videos and video translation with lip-sync.", url: "https://www.heygen.com", category: "Video", icon: "🗣️", badge: "Freemium" },
  { name: "Runway", desc: "AI video generation, editing and text-to-video.", url: "https://runwayml.com", category: "Video", icon: "🚀", badge: "Freemium" },
  { name: "Pictory", desc: "Turn long articles and scripts into short videos.", url: "https://pictory.ai", category: "Video", icon: "🎞️", badge: "Freemium" },
  { name: "Descript", desc: "Edit video by editing the transcript — super easy.", url: "https://www.descript.com", category: "Video", icon: "🎙️", badge: "Freemium" },
  { name: "InVideo", desc: "AI-powered video maker with templates and stock footage.", url: "https://invideo.io", category: "Video", icon: "📼", badge: "Freemium" },

  // ===== CODING =====
  { name: "GitHub Copilot", desc: "AI pair programmer inside your code editor.", url: "https://github.com/features/copilot", category: "Coding", icon: "🐙", badge: "Freemium" },
  { name: "Cursor", desc: "AI-first code editor that understands your whole project.", url: "https://cursor.com", category: "Coding", icon: "⚡", badge: "Freemium" },
  { name: "Codeium", desc: "Free AI autocomplete and chat for 70+ languages.", url: "https://codeium.com", category: "Coding", icon: "💻", badge: "Free" },
  { name: "Replit", desc: "Code, build and deploy apps with AI in the browser.", url: "https://replit.com", category: "Coding", icon: "🔁", badge: "Freemium" },
  { name: "Vercel v0", desc: "Generate UI code from text prompts instantly.", url: "https://v0.dev", category: "Coding", icon: "▲", badge: "Freemium" },
  { name: "Tabnine", desc: "Private, secure AI code completion for teams.", url: "https://www.tabnine.com", category: "Coding", icon: "⌨️", badge: "Freemium" },

  // ===== PRODUCTIVITY =====
  { name: "Notion AI", desc: "Write, summarize and plan inside your Notion workspace.", url: "https://www.notion.so", category: "Productivity", icon: "🗂️", badge: "Freemium" },
  { name: "Otter.ai", desc: "Real-time meeting transcription and summaries.", url: "https://otter.ai", category: "Productivity", icon: "🦦", badge: "Freemium" },
  { name: "Tldv", desc: "Record, transcribe and highlight meeting moments.", url: "https://tldv.io", category: "Productivity", icon: "⏰", badge: "Freemium" },
  { name: "Raycast", desc: "AI-powered launcher for Mac that automates your day.", url: "https://www.raycast.com", category: "Productivity", icon: "🎯", badge: "Freemium" },
  { name: "Motion", desc: "AI calendar that auto-schedules your tasks and meetings.", url: "https://www.usemotion.com", category: "Productivity", icon: "📅", badge: "Freemium" },
  { name: "Zapier AI", desc: "Automate workflows between 7000+ apps with AI.", url: "https://zapier.com", category: "Productivity", icon: "⚡", badge: "Freemium" },

  // ===== AUDIO =====
  { name: "ElevenLabs", desc: "Most realistic AI voices for voiceovers and dubbing.", url: "https://elevenlabs.io", category: "Audio", icon: "🔊", badge: "Freemium" },
  { name: "Suno", desc: "Create full songs with vocals from a text prompt.", url: "https://suno.com", category: "Audio", icon: "🎵", badge: "Freemium" },
  { name: "Whisper (OpenAI)", desc: "Free open-source speech-to-text transcription.", url: "https://github.com/openai/whisper", category: "Audio", icon: "🎧", badge: "Free" },
  { name: "Adobe Podcast", desc: "Enhance voice recordings to studio quality free.", url: "https://podcast.adobe.com", category: "Audio", icon: "🎙️", badge: "Free" },
  { name: "Murf", desc: "AI voiceovers in 120+ voices and 20+ languages.", url: "https://murf.ai", category: "Audio", icon: "🗣️", badge: "Freemium" },

  // ===== LEARNING =====
  { name: "Coursera", desc: "Learn AI, data and tech from top universities.", url: "https://www.coursera.org", category: "Learning", icon: "🎓", badge: "Freemium" },
  { name: "Khan Academy", desc: "Free world-class lessons with AI tutor 'Khanmigo'.", url: "https://www.khanacademy.org", category: "Learning", icon: "📚", badge: "Free" },
  { name: "Duolingo", desc: "Learn languages free with AI-powered practice.", url: "https://www.duolingo.com", category: "Learning", icon: "🦉", badge: "Free" },
  { name: "Fast.ai", desc: "Free practical deep learning courses for everyone.", url: "https://www.fast.ai", category: "Learning", icon: "🚀", badge: "Free" },
  { name: "PromptBase", desc: "Buy & sell AI prompts for better AI results.", url: "https://promptbase.com", category: "Learning", icon: "💡", badge: "Freemium" },

  // ===== ADDED: BATCH 2 (10 new tools) =====
  { name: "Perplexity", desc: "AI search engine that answers with cited sources.", url: "https://www.perplexity.ai", category: "Learning", icon: "🔎", badge: "Freemium" },
  { name: "NotebookLM", desc: "Google's AI research assistant that studies your documents.", url: "https://notebooklm.google.com", category: "Learning", icon: "📓", badge: "Free" },
  { name: "Gamma", desc: "Generate beautiful presentations and docs with AI in seconds.", url: "https://gamma.app", category: "Productivity", icon: "📊", badge: "Freemium" },
  { name: "Midjourney", desc: "Stunning artistic AI image generation — industry favorite.", url: "https://www.midjourney.com", category: "Image", icon: "🎨", badge: "Paid" },
  { name: "Ideogram", desc: "AI images with perfect text rendering — great for logos.", url: "https://ideogram.ai", category: "Image", icon: "🅰️", badge: "Freemium" },
  { name: "Pika", desc: "Turn text and images into short AI videos easily.", url: "https://pika.art", category: "Video", icon: "🎬", badge: "Freemium" },
  { name: "Luma Dream Machine", desc: "Cinematic AI video generation from text prompts.", url: "https://lumalabs.ai/dream-machine", category: "Video", icon: "🌈", badge: "Freemium" },
  { name: "Bolt.new", desc: "Build and deploy full web apps from a text prompt in browser.", url: "https://bolt.new", category: "Coding", icon: "⚡", badge: "Freemium" },
  { name: "Framer", desc: "Design and publish AI-powered websites without code.", url: "https://www.framer.com", category: "Coding", icon: "🌀", badge: "Freemium" },
  { name: "Udio", desc: "Create professional AI music tracks from text prompts.", url: "https://www.udio.com", category: "Audio", icon: "🎹", badge: "Freemium" },
];

/* =========================================================
   APP LOGIC — Change karne ki zaroorat nahi
   ========================================================= */

const grid = document.getElementById("toolsGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.getElementById("filterButtons");
const noResults = document.getElementById("noResults");
const sectionTitle = document.getElementById("sectionTitle");
const resultsInfo = document.getElementById("resultsInfo");
const toolCount = document.getElementById("toolCount");

let activeCategory = "All";
let searchTerm = "";

// ---- Category list ----
const categories = ["All", ...Array.from(new Set(TOOLS.map(t => t.category)))];

// ---- Render filter buttons ----
categories.forEach(cat => {
  const btn = document.createElement("button");
  btn.className = "filter-btn" + (cat === "All" ? " active" : "");
  btn.textContent = cat;
  btn.addEventListener("click", () => {
    activeCategory = cat;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
  filterButtons.appendChild(btn);
});

// ---- Render tools ----
function render() {
  const term = searchTerm.trim().toLowerCase();

  const filtered = TOOLS.filter(tool => {
    const matchCat = activeCategory === "All" || tool.category === activeCategory;
    const matchSearch =
      !term ||
      tool.name.toLowerCase().includes(term) ||
      tool.desc.toLowerCase().includes(term) ||
      tool.category.toLowerCase().includes(term);
    return matchCat && matchSearch;
  });

  grid.innerHTML = "";

  filtered.forEach(tool => {
    const card = document.createElement("div");
    card.className = "tool-card";
    card.innerHTML = `
      <div class="tool-top">
        <div class="tool-icon">${tool.icon}</div>
        <div>
          <div class="tool-name">${tool.name}</div>
          <div class="tool-badge">${tool.badge}</div>
        </div>
      </div>
      <p class="tool-desc">${tool.desc}</p>
      <div class="tool-footer">
        <span class="tool-tag">${tool.category}</span>
        <a class="tool-link" href="${tool.url}" target="_blank" rel="noopener noreferrer">Visit →</a>
      </div>
    `;
    grid.appendChild(card);
  });

  // Update UI text
  sectionTitle.textContent = activeCategory === "All" ? "All Tools" : activeCategory + " Tools";
  resultsInfo.textContent = `${filtered.length} tool${filtered.length !== 1 ? "s" : ""} found`;
  noResults.style.display = filtered.length === 0 ? "block" : "none";
}

// ---- Search ----
searchInput.addEventListener("input", e => {
  searchTerm = e.target.value;
  render();
});

// ---- Newsletter (demo) ----
function handleSubscribe(e) {
  e.preventDefault();
  const email = document.getElementById("emailInput").value;
  document.getElementById("subscribeMsg").textContent =
    `✅ Thanks! ${email} is subscribed (demo — connect a real service later).`;
  document.getElementById("emailInput").value = "";
  return false;
}

// ---- Init ----
toolCount.textContent = TOOLS.length;
render();
