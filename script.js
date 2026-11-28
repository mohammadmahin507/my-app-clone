const commentsHtml = isOpen
        ? 
          <div class="comments-box">
            ${
              comments.length
                ? comments
                    .map(
                      (c) => 
                    <div class="comment-item">
                      <strong>@${escapeHtml(c.author)}:</strong> ${escapeHtml(c.text)}
                    </div>
                  
                    )
                    .join("")
                : <div class="profile-sub">No comments yet.</div>
            }
            <form class="comment-form" onsubmit="addComment(event, ${post.id})">
              <input
                type="text"
                id="commentInput-${post.id}"
                placeholder="Write a comment..."
                required
              />
              <button type="submit">Reply</button>
            </form>
          </div>
        
        : "";

      return 
        <article class="card">
          <div class="post-meta">
            <div>
              <strong>@${escapeHtml(post.author)}</strong>
              <span class="badge">${escapeHtml(post.category || "Notes")}</span>
            </div>
            <span>${escapeHtml(post.time)}</span>
          </div>
          <div class="post-text">${escapeHtml(post.text)}</div>
          <div class="post-actions">
            <button class="ghost" type="button" onclick="toggleLike(${post.id})">
              Like (${post.likes})
            </button>
            <button class="ghost" type="button" onclick="toggleComments(${post.id})">
              Comments (${comments.length})
            </button>
            <button class="danger" type="button" onclick="deletePost(${post.id})">
              Delete
            </button>
          </div>
          ${commentsHtml}
        </article>
      ;
    })
    .join("");
}

window.toggleLike = function (id) {
  const posts = loadPosts().map((p) =>
    p.id === id ? { ...p, likes: p.likes + 1 } : p
  );
  savePosts(posts);
  renderPosts();
};

window.deletePost = function (id) {
  const posts = loadPosts().filter((p) => p.id !== id);
  openComments.delete(id);
  savePosts(posts);
  renderPosts();
};

window.toggleComments = function (id) {
  if (openComments.has(id)) {
    openComments.delete(id);
  } else {
    openComments.add(id);
  }
  renderPosts();
};

window.addComment = function (event, id) {
  event.preventDefault();
  const input = document.getElementById(commentInput-${id});
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  const posts = loadPosts().map((p) => {
    if (p.id !== id) return p;
    const existing = Array.isArray(p.comments) ? p.comments : [];
    return {
      ...p,
      comments: [...existing, { id: Date.now(), author: CURRENT_USER, text }]
    };
  });

  openComments.add(id);
  savePosts(posts);
  renderPosts();
};

publishBtn.addEventListener("click", () => {
  const text = postInput.value.trim();
  if (!text) return;
  const catSelect = document.getElementById("categorySelect");
  const category = catSelect ? catSelect.value : "Notes";

  const posts = loadPosts();
  posts.unshift({
    id: Date.now(),
    author: CURRENT_USER,
    category,
    time: "Now",
    text,
    likes: 0,
    comments: []
  });
  savePosts(posts);
  postInput.value = "";
  renderPosts();
});

searchInput.addEventListener("input", renderPosts);

createToolbar();
renderPosts();
