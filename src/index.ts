const API_BASE = "https://logam-mulia-api.iamutaki.workers.dev";

const server = Bun.serve({
  port: 3000,

  development: {
    hmr: true,
    console: true, 
  },

  routes: {
    "/api/*": async (req) => {
      const url = new URL(req.url);
      const target = `${API_BASE}${url.pathname}${url.search}`;
      console.log(`📡 Proxy → ${target}`);
      try {
        const res = await fetch(target, {
          headers: { Accept: "application/json" },
        });
        const data = await res.json();
        return Response.json(data, { status: res.status });
      } catch (err) {
        return Response.json({ success: false, error: String(err) }, { status: 502 });
      }
    },

    "/": Bun.file(import.meta.dir + "/index.html"),
  },
});

console.log(`🚀 http://localhost:${server.port}`);