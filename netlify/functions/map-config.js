/* Hands the page its Mapbox public token from the environment, so the token
   lives in .env / Netlify env vars instead of the repo.

   Env var (Netlify → Site settings → Environment, or .env for `netlify dev`):
     MAPBOX_TOKEN   — a public (pk.*) token; restrict it to your site's URLs
                      at https://account.mapbox.com/access-tokens/
*/
exports.handler = async () => ({
  statusCode: 200,
  headers: {
    "Content-Type": "application/json",
    "Cache-Control": "no-cache",   // so a new token shows up on the next reload
  },
  body: JSON.stringify({ mapboxToken: process.env.MAPBOX_TOKEN || null }),
});
