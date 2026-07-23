// ✅ IMPORT html-nya — ini yang bikin Bun nge-bundle <script> & expose route-nya
import indexHtml from "./index.html";

const API_BASE = "https://logam-mulia-api.iamutaki.workers.dev";

const server = Bun.serve({
  port: 3000,

  routes: {
    "/api/*": async (req) => {
      const url = new URL(req.url);
      const target = `${API_BASE}${url.pathname}${url.search}`;
      console.log(`📡 Proxy → ${target}`);
      try {
        const res = await fetch(target, { headers: { Accept: "application/json" } });
        const text = await res.text(); 
        return new Response(text, {
          status: res.status,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return Response.json({ success: false, error: String(err) }, { status: 502 });
      }
    },

    "/": indexHtml,
  },

  development: {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 http://localhost:${server.port}`);