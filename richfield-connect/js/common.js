/* =====================================================
   common.js
   Shared utilities: navigation highlighting, nav hover
   animations, toast notifications, helpers for
   localStorage access used across all pages.
   ===================================================== */

// Storage keys used across the application
const RF_STORAGE = {
  USER: 'rf_user',
  POSTS: 'rf_posts'
};

/* Retrieve currently registered user from localStorage */
function rfGetUser() {
  try {
    const raw = localStorage.getItem(RF_STORAGE.USER);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

/* Save user to localStorage */
function rfSaveUser(user) {
  localStorage.setItem(RF_STORAGE.USER, JSON.stringify(user));
}

/* Retrieve posts array from localStorage */
function rfGetPosts() {
  try {
    const raw = localStorage.getItem(RF_STORAGE.POSTS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/* Persist posts array to localStorage */
function rfSavePosts(posts) {
  localStorage.setItem(RF_STORAGE.POSTS, JSON.stringify(posts));
}

/* Build initials avatar from a full name */
function rfInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return ((parts[0][0] || '') + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

/* Escape HTML to keep user-generated content safe in the DOM */
function rfEscape(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* Show a transient toast notification */
function rfToast(message) {
  let $toast = $('#rf-toast');
  if (!$toast.length) {
    $toast = $('<div id="rf-toast" class="toast"></div>').appendTo('body');
  }
  $toast.text(message).fadeIn(200).delay(2200).fadeOut(400);
}

/* Format a JS Date to a friendly string */
function rfFormatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

/* Highlight active nav link + add hover animation enhancement */
$(function () {
  // Determine current page filename for active-link highlighting
  const path = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-links a').each(function () {
    const href = $(this).attr('href');
    if (href === path) $(this).addClass('active');
  });

  // jQuery-powered nav hover animation (UI enhancement #3)
  $('.nav-links a').hover(
    function () { $(this).stop(true, true).animate({ paddingLeft: '1.1rem', paddingRight: '1.1rem' }, 180); },
    function () { $(this).stop(true, true).animate({ paddingLeft: '0.9rem', paddingRight: '0.9rem' }, 180); }
  );
});

/* Set current year in footers (avoids any inline script tags) */
$(function () { $('#year').text(new Date().getFullYear()); });
