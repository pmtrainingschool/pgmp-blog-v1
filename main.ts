const files: Record<string, [string, string]> = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/title.webp": ["title.webp", "image/webp"],
};
Deno.serve(async (req) => {
  const path = new URL(req.url).pathname;
  const entry = files[path];
  if (!entry) return new Response("Not found", { status: 404 });
  const data = await Deno.readFile(new URL(entry[0], import.meta.url));
  return new Response(data, { headers: { "content-type": entry[1] } });
});
