# Design & Aesthetics Standard: Anti-"Vibe Coding" Policy

This project strictly adheres to professional, authentic software design standards. Under no circumstances should AI-generated design cliches or "vibe-coded" tropes be introduced into this codebase.

## 1. Forbidden Visual & Interactive Tropes
- **No Purple Gradients:** Do not use purple, violet, indigo, or fuchsia gradients or accent glow schemes. Use the brand palette: `#0B4F4A` (Teal), `#6FAE8B` (Sage), `#E9A23B` (Saffron), `#EAF5F0` (Mint), and `#1A2926` (Charcoal).
- **No Pill-Shaped Buttons:** Interactive buttons and chips must use refined, modern border radii (`rounded-xl`, `rounded-lg`, or `rounded-md`), never `rounded-full` pill buttons.
- **No Em Dashes (—):** Never use em dashes anywhere in UI copy, titles, meta tags, logs, or error responses. Use colons, semicolons, hyphens, or natural phrasing.
- **No Emoji Icons in UI:** Do not use emoji characters as UI action icons or section markers. Always use crisp, semantic Lucide SVG icons.
- **No Over-The-Top Scroll or Cursor Animations:** Avoid cursor followers, custom trail effects, continuous parallax wobble, or intrusive scroll triggers. Keep micro-interactions subtle, functional, and performant.

## 2. Forbidden Content & Metrics
- **No Fake Reviews or Testimonials:** Never render fabricated quotes, avatar heads with stock names, or faux 5-star ratings.
- **No Fake Customer Count Stats:** Never invent user counters (e.g., "10,000+ satisfied patients", "99.9% clinical accuracy"). State concrete, verifiable functionality instead.
- **No Vague Hero Text:** Hero copy must explain exactly what the platform does, for whom, and how it works without hollow marketing buzzwords.
- **No AI-Slop Photos or Copy:** Never use surreal AI-generated imagery or AI-slop corporate boilerplate. Use genuine culinary knowledge and evidenced nutritional science.

## 3. Mandatory Pre-Launch Checklist
Before shipping to production:
1. **Custom Domain:** Connect and verify custom domain with TLS/SSL certificate.
2. **Dedicated Favicon:** Ensure `public/favicon.svg` and `index.html` favicon links are present and rendering cleanly.
3. **No 'Made with AI' Tag:** Ensure no watermarks, footer badges, or metadata declare "Made with AI" or similar tags.
4. **Legal Compliance Pages:** Maintain dedicated, accessible **Privacy Policy** (`/privacy`) and **Terms and Conditions** (`/terms`) pages with footer navigation links.
5. **Zero Mistakes:** Always verify that automated health checks (`npm run check`) and production builds (`npm run build`) pass cleanly with zero errors.
