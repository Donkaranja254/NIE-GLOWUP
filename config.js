// ===== GlowUp Ruiru — Online database settings =====
// Use the SAME Supabase url + key in BOTH websites (public-site and admin-site)
// so that they share the same data. See SETUP.md.
window.GLOWUP_CLOUD = {
  url: '',   // e.g. https://abcdxyz.supabase.co
  key: ''    // the "anon" / "publishable" key
};

// Admin WhatsApp number shown on the "Forgot password" page (the public site
// never downloads the admin account, so the number goes here).
window.GLOWUP_ADMIN_CONTACT = '';   // e.g. '0712345678'
