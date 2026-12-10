// Owner admin accounts. Whoever signs in with one of these emails (email login link = the inbox is proven)
// is an administrator, also in database mode, without editing profiles by hand. They also receive the
// admin notifications: new applications, signed contracts (with the PDF attached), offers to review…
// ADMIN_EMAILS (comma separated) overrides the default; the first one is the notification address
// unless ADMIN_NOTIFY_EMAIL is set.
export const ADMIN_EMAILS = (process.env.ADMIN_EMAILS ?? "contact@vengapass.com")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

export const isOwnerAdmin = (email?: string | null) => !!email && ADMIN_EMAILS.includes(email.trim().toLowerCase());
