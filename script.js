const STORAGE_KEY = "pulsefeed_posts_v1";
const postInput = document.getElementById("postInput");
const publishBtn = document.getElementById("publishBtn");
const searchInput = document.getElementById("searchInput");
const feedList = document.getElementById("feedList");

const defaultPosts = [
  {
    id: 1,
    author: "Mahin",
    time: "Just now",
    text: "Started building my app clone prototype on GitHub Pages.",
    likes: 3
  }
];

function loadPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts));
      return defaultPosts;
    }
    return JSON.parse(raw);
  } catch {
    return defaultPosts;
  }
}

function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPosts() {
  const query = searchInput.value.trim().toLowerCase();
  const posts = loadPosts().filter((p) =>
    p.text.toLowerCase().includes(query)
  );

  if (posts.length === 0) {
    feedList.innerHTML = <div class="empty">No matching posts found.</div>;
    return;
  }

  feedList.innerHTML = posts
    .map(
      (post) => 
      <article class="card">
        <div class="post-meta">
          <strong>@${escapeHtml(post.author)}</strong>
          <span>${escapeHtml(post.time)}</span>
        </div>
        <div class="post-text">${escapeHtml(post.text)}</div>
        <div class="post-actions">
          <button class="ghost" type="button" onclick="toggleLike(${post.id})">
            Like (${post.likes})
          </button>
        </div>
      </article>
    
    )
    .join("");
}

window.toggleLike = function (id) {
  const posts = loadPosts().map((p) =>
    p.id === id ? { ...p, likes: p.likes + 1 } : p
  );
  savePosts(posts);
  renderPosts();
};

publishBtn.addEventListener("click", () => {
  const text = postInput.value.trim();
  if (!text) return;
  const posts = loadPosts();
  posts.unshift({
    id: Date.now(),
    author: "Mahin",
    time: "Now",
    text,
    likes: 0
  });
  savePosts(posts);
  postInput.value = "";
  renderPosts();
});

searchInput.addEventListener("input", renderPosts);

renderPosts();
