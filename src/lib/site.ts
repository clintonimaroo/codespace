// Created by Clinton Imaro on 28th November 2026.
export const SITE_URL = "https://codespaces.org";
export const SITE_NAME = "Code Space";
export const SOCIALS = [
  "https://x.com/CodeSpaceHQ",
  "https://www.linkedin.com/company/codespacehq",
  "https://www.instagram.com/codesspace",
  "https://substack.com/@codespaces",
];

export function pageMeta(path: string, title: string, description: string) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { url, title: `${title} | ${SITE_NAME}`, description },
    twitter: { title: `${title} | ${SITE_NAME}`, description },
  };
}
