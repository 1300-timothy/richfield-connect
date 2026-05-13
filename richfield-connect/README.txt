Richfield Connect — Front-End Prototype
=======================================

A multi-page student social platform prototype built with HTML5, CSS3,
JavaScript, and jQuery. Data persists via Browser Local Storage.

How to run
----------
Just open `index.html` in any modern browser. No build step or server is
required. (Internet access is needed once to load jQuery via CDN.)

Pages
-----
- index.html    Home / landing page
- about.html    About the platform
- signup.html   Registration with live profile preview
- profile.html  Dynamic profile populated from localStorage
- feed.html     Interactive post feed with like + delete

File structure
--------------
index.html
about.html
signup.html
profile.html
feed.html
css/
  styles.css
js/
  common.js   (shared helpers, nav hover animation)
  signup.js   (validation + live preview)
  profile.js  (dynamic profile + slide toggle)
  feed.js     (compose, like, delete, persistence, fade-in)
assets/
  (placeholder for any media)

jQuery UI enhancements implemented
----------------------------------
1. Fade-in effect for newly created posts
2. Slide toggle for the profile detail section
3. Navigation hover animation
4. Animated "pulse" effect on the like button when toggled

Notes
-----
- No frameworks (React/Angular/Vue) used.
- No CSS frameworks (e.g. Bootstrap) used.
- jQuery is loaded via CDN as required.
- All JavaScript lives in external files — no inline <script> blocks.
- Passwords are stored in localStorage for demo only — never do this in
  a real production app.
