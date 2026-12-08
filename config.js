/* Unifour Fresh settings. Leave these empty and the app still works; everything is saved on each person's device.
   Fill them in (see README.md) to switch on sign-in, sync across devices, reviews and corrections. */
window.UF_CONFIG = {
  supabaseUrl: "",   // e.g. "https://abcdefgh.supabase.co"
  supabaseKey: "",   // the project's public "anon" key (safe to publish; the database rules in supabase-setup.sql protect the data)
  contactEmail: ""   // optional: shown on the About screen, and used for corrections when Supabase is not set up
};
