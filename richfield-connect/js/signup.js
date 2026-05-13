/* =====================================================
   signup.js
   Handles registration form: real-time validation,
   live profile preview (jQuery), and persistence to
   localStorage. On success, redirects to profile.html
   ===================================================== */

$(function () {
  const $form = $('#signup-form');

  /* ---------- Validators ---------- */
  const validators = {
    fullName: function (v) {
      if (!v.trim()) return 'Full name is required.';
      if (v.trim().length < 3) return 'Please enter your full name.';
      return '';
    },
    studentNumber: function (v) {
      if (!v.trim()) return 'Student number is required.';
      if (!/^\d+$/.test(v.trim())) return 'Student number must be numeric only.';
      if (v.trim().length < 5) return 'Student number is too short.';
      return '';
    },
    campus: function (v) {
      if (!v) return 'Please select a campus or DL.';
      return '';
    },
    email: function (v) {
      if (!v.trim()) return 'Email address is required.';
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!re.test(v.trim())) return 'Please enter a valid email address.';
      return '';
    },
    password: function (v) {
      if (!v) return 'Password is required.';
      if (v.length < 8) return 'Password must be at least 8 characters.';
      return '';
    },
    confirmPassword: function (v) {
      const p = $('#password').val();
      if (!v) return 'Please confirm your password.';
      if (v !== p) return 'Passwords do not match.';
      return '';
    },
    interests: function (v) {
      if (!v.trim()) return 'Please list at least one interest.';
      return '';
    },
    bio: function (v) {
      if (!v.trim()) return 'A short bio is required.';
      if (v.trim().length < 10) return 'Bio should be at least 10 characters.';
      return '';
    }
  };

  /* Apply validation result to a field (inline error + visual indicator) */
  function applyValidation($field, errorText) {
    const $err = $field.siblings('.error-msg');
    if (errorText) {
      $field.addClass('invalid').removeClass('valid');
      $err.text(errorText);
      return false;
    } else {
      $field.removeClass('invalid').addClass('valid');
      $err.text('');
      return true;
    }
  }

  /* Run validation for a single field by id */
  function validateField(id) {
    const $field = $('#' + id);
    const fn = validators[id];
    if (!fn) return true;
    return applyValidation($field, fn($field.val()));
  }

  /* Real-time validation on input/change/blur for every field */
  Object.keys(validators).forEach(function (id) {
    $('#' + id).on('input change blur', function () {
      validateField(id);
      // Re-validate confirm password when password changes
      if (id === 'password' && $('#confirmPassword').val()) {
        validateField('confirmPassword');
      }
    });
  });

  /* ---------- Live profile preview (jQuery) ---------- */
  // Name updates instantly as user types
  $('#fullName').on('input', function () {
    const name = $(this).val().trim();
    $('#preview-name').text(name || 'Your Name');
    $('#preview-avatar').text(name ? rfInitials(name) : '?');
  });

  // Bio updates instantly as user types
  $('#bio').on('input', function () {
    const bio = $(this).val().trim();
    $('#preview-bio').text(bio || 'Your short bio will appear here...');
  });

  // Interests render as styled tags
  $('#interests').on('input', function () {
    const raw = $(this).val();
    const tags = raw.split(',').map(t => t.trim()).filter(Boolean);
    const $container = $('#preview-tags').empty();
    tags.forEach(function (t) {
      $('<span class="tag"></span>').text(t).appendTo($container);
    });
  });

  /* ---------- Form submission ---------- */
  $form.on('submit', function (e) {
    e.preventDefault(); // Prevent default form submission

    // Validate every field
    let valid = true;
    Object.keys(validators).forEach(function (id) {
      if (!validateField(id)) valid = false;
    });

    if (!valid) {
      rfToast('Please fix the highlighted errors.');
      // Smoothly scroll to first invalid field
      const $firstInvalid = $('.invalid').first();
      if ($firstInvalid.length) {
        $('html, body').animate({ scrollTop: $firstInvalid.offset().top - 120 }, 300);
      }
      return;
    }

    // Build user object and persist
    const user = {
      fullName: $('#fullName').val().trim(),
      studentNumber: $('#studentNumber').val().trim(),
      campus: $('#campus').val(),
      email: $('#email').val().trim(),
      password: $('#password').val(), // demo only - never store passwords client-side in production
      interests: $('#interests').val().split(',').map(t => t.trim()).filter(Boolean),
      bio: $('#bio').val().trim(),
      registeredAt: new Date().toISOString()
    };

    rfSaveUser(user);
    rfToast('Welcome to Richfield Connect, ' + user.fullName.split(' ')[0] + '!');

    // Redirect to profile page after a brief moment so the toast is visible
    setTimeout(function () {
      window.location.href = 'profile.html';
    }, 700);
  });
});
