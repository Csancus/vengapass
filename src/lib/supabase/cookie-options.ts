// Supabase auth cookies: only the server reads them (there is no browser client), so scripts never get the tokens.
export const AUTH_COOKIE_OPTIONS = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/" };
