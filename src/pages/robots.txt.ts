import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://stikazo.vercel.app');
  const sitemapUrl = new URL('/sitemap.xml', origin).href;
  const llmsUrl = new URL('/llms.txt', origin).href;

  const body = `# Robots.txt — Stikazo (cry.code)
User-agent: *
Allow: /

# AI Search & Answer Engines (AEO / GEO)
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${sitemapUrl}
# LLMs & AI index: ${llmsUrl}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
