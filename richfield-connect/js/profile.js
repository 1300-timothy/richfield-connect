/* =====================================================
   profile.js
   Loads the registered user from localStorage and
   dynamically populates the profile page. No values
   are hardcoded in the markup. Includes slide toggle
   for the profile detail section (jQuery enhancement).
   ===================================================== */

$(function () {
  const user = rfGetUser();

  // If no user is registered, prompt to sign up
  if (!user) {
    $('#profile-content').hide();
    $('#no-user').show();
    return;
  }

  // Populate header
  $('#profile-avatar').text(rfInitials(user.fullName));
  $('#profile-name').text(user.fullName);
  $('#profile-email').text(user.email);

  // Populate detail rows dynamically
  $('#detail-fullName').text(user.fullName);
  $('#detail-studentNumber').text(user.studentNumber);
  $('#detail-campus').text(user.campus);
  $('#detail-email').text(user.email);
  $('#detail-registered').text(rfFormatDate(user.registeredAt));

  // Populate bio
  $('#profile-bio').text(user.bio);

  // Render interests as tags
  const $tagWrap = $('#profile-interests').empty();
  (user.interests || []).forEach(function (t) {
    $('<span class="profile-tag-light"></span>').text(t).appendTo($tagWrap);
  });

  /* jQuery slide toggle on the detail section header (UI enhancement #2) */
  $('.section-toggle').on('click', function () {
    const $body = $($(this).data('target'));
    $body.slideToggle(280);
    const $arrow = $(this).find('.arrow');
    $arrow.text($arrow.text() === '▾' ? '▸' : '▾');
  });

  // Sign out clears the user (and posts) and returns home
  $('#sign-out').on('click', function () {
    if (!confirm('Sign out and clear your local profile?')) return;
    localStorage.removeItem(RF_STORAGE.USER);
    localStorage.removeItem(RF_STORAGE.POSTS);
    window.location.href = 'index.html';
  });
});
