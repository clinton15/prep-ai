/*
    Shared cookie options for the JWT auth cookie.

    Local (http://localhost, same-site): sameSite=lax, secure=false
    Production (Vercel ↔ Render, cross-site): sameSite=none, secure, partitioned

    Partitioned (CHIPS) is required. Browsers drop unpartitioned cross-site
    cookies, so login still returns the user but later calls have no token
    and fail with 401. Logout uses these same flags so the cookie clears.
*/
const isProd = process.env.NODE_ENV === 'production';

const getAuthCookieOptions = () => ({
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    partitioned: isProd,
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
});

module.exports = {
    getAuthCookieOptions,
};
