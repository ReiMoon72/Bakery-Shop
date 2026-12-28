export default defineEventHandler((event) => {
  if (event.path.startsWith("/api/auth/")) {
    setHeader(event, "Cache-Control", "no-store");
  }
});
