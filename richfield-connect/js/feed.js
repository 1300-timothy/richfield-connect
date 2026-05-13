/* =====================================================
   feed.js
   Implements the interactive feed: composing posts,
   like toggle with counter, delete with confirmation,
   localStorage persistence, and jQuery fade-in effect
   on newly created posts.
   ===================================================== */

$(function () {
  const user = rfGetUser();

  // Require a registered user to access the feed
  if (!user) {
    $('#feed-content').hide();
    $('#no-user').show();
    return;
  }

  // Show composer author label
  $('#composer-author').text(user.fullName);
  $('#composer-avatar').text(rfInitials(user.fullName));

  const $list = $('#post-list');
  const $textarea = $('#post-text');
  const $charCount = $('#char-count');
  const MAX_LEN = 500;

  /* Render a single post into the DOM and fade it in */
  function renderPost(post, prepend) {
    const liked = !!post.likedBy && post.likedBy.includes(user.studentNumber);
    const $post = $(`
      <article class="post" data-id="${post.id}">
        <div class="post-header">
          <div class="post-avatar">${rfEscape(rfInitials(post.author))}</div>
          <div>
            <div class="post-author">${rfEscape(post.author)}</div>
            <div class="post-time">${rfEscape(rfFormatDate(post.createdAt))}</div>
          </div>
        </div>
        <div class="post-body">${rfEscape(post.content)}</div>
        <div class="post-actions">
          <button class="btn btn-like ${liked ? 'liked' : ''}" data-action="like">
            ♥ <span class="like-count">${post.likes || 0}</span>
          </button>
          <button class="btn btn-danger" data-action="delete">Delete</button>
        </div>
      </article>
    `);
    if (prepend) $list.prepend($post); else $list.append($post);
    $post.fadeIn(350); // jQuery fade-in (UI enhancement #1)
  }

  /* Render all stored posts; show empty state when none exist */
  function renderAll() {
    $list.empty();
    const posts = rfGetPosts();
    if (!posts.length) {
      $('#empty-state').show();
      return;
    }
    $('#empty-state').hide();
    // Newest first
    posts.slice().reverse().forEach(function (p) { renderPost(p, false); });
  }

  /* Live character counter for composer */
  $textarea.on('input', function () {
    const len = $(this).val().length;
    $charCount.text(len + ' / ' + MAX_LEN);
    if (len > MAX_LEN) $charCount.css('color', 'var(--rf-error)');
    else $charCount.css('color', '');
  });

  /* Submit post — no page refresh */
  $('#composer-form').on('submit', function (e) {
    e.preventDefault();
    const content = $textarea.val().trim();
    if (!content) {
      $textarea.focus();
      rfToast('Write something before posting.');
      return;
    }
    if (content.length > MAX_LEN) {
      rfToast('Post is too long (max ' + MAX_LEN + ' characters).');
      return;
    }

    const post = {
      id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      author: user.fullName,
      authorId: user.studentNumber,
      content: content,
      createdAt: new Date().toISOString(),
      likes: 0,
      likedBy: []
    };

    const posts = rfGetPosts();
    posts.push(post);
    rfSavePosts(posts);

    $('#empty-state').hide();
    renderPost(post, true);

    // Reset composer
    $textarea.val('');
    $charCount.text('0 / ' + MAX_LEN);
    rfToast('Post shared with the community.');
  });

  /* Event delegation for like + delete buttons (works for dynamic posts) */
  $list.on('click', '[data-action="like"]', function () {
    const $post = $(this).closest('.post');
    const id = $post.data('id');
    const posts = rfGetPosts();
    const idx = posts.findIndex(p => p.id === id);
    if (idx === -1) return;

    const p = posts[idx];
    p.likedBy = p.likedBy || [];
    const myId = user.studentNumber;
    const alreadyLiked = p.likedBy.includes(myId);

    if (alreadyLiked) {
      p.likedBy = p.likedBy.filter(x => x !== myId);
      p.likes = Math.max(0, (p.likes || 0) - 1);
    } else {
      p.likedBy.push(myId);
      p.likes = (p.likes || 0) + 1;
    }

    posts[idx] = p;
    rfSavePosts(posts);

    // Toggle visual styling and animate the count (jQuery UI enhancement #4)
    const $btn = $(this);
    $btn.toggleClass('liked');
    const $count = $btn.find('.like-count');
    $count.text(p.likes);
    $btn.stop(true, true)
        .animate({ paddingLeft: '1.2rem', paddingRight: '1.2rem' }, 120)
        .animate({ paddingLeft: '0.8rem', paddingRight: '0.8rem' }, 120);
  });

  $list.on('click', '[data-action="delete"]', function () {
    const $post = $(this).closest('.post');
    const id = $post.data('id');
    if (!confirm('Are you sure you want to delete this post?')) return;

    // Remove from storage
    const posts = rfGetPosts().filter(p => p.id !== id);
    rfSavePosts(posts);

    // Animate removal
    $post.slideUp(250, function () {
      $(this).remove();
      if (!rfGetPosts().length) $('#empty-state').show();
    });
    rfToast('Post deleted.');
  });

  // Initial render
  renderAll();
});
