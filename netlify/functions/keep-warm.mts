// Created by Clinton Imaro on 28th November 2026.
const urls = ["https://codespaces.org/admin/login", "https://codespaces.org/api/blog?limit=1&depth=0"];

export default async () => {
  await Promise.all(urls.map((u) => fetch(u, { headers: { "user-agent": "codespace-keep-warm" } }).catch(() => null)));
  return new Response("ok");
};

export const config = { schedule: "*/5 * * * *" };
