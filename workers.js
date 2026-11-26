
export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/osbc" && request.method === "GET") {
      try {
        const res = await fetch("https://osbc.co.in/HTTP_PUBLIC/MRPList.aspx", {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          },
        });

        const text = await res.text();

        return new Response(text, {
          status: res.status,
          headers: { "Content-Type": "text/plain; charset=UTF-8" },
        });
      } catch (err) {
        return new Response("Failed to connect to external service", { status: 502 });
      }
    }

    return new Response("Not Found", { status: 404 });
  },
};
