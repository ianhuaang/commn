import { Badge } from "./ui/Badge";

const LINKS = [
  { key: "instagram", label: "Instagram", href: (v: string) => `https://instagram.com/${v.replace(/^@/, "")}` },
  { key: "tiktok", label: "TikTok", href: (v: string) => `https://tiktok.com/@${v.replace(/^@/, "")}` },
  { key: "linkedin", label: "LinkedIn", href: (v: string) => (v.startsWith("http") ? v : `https://${v}`) },
  { key: "twitter", label: "X", href: (v: string) => `https://x.com/${v.replace(/^@/, "")}` },
] as const;

export function SocialLinksDisplay({
  user,
}: {
  user: {
    instagram?: string | null;
    tiktok?: string | null;
    linkedin?: string | null;
    twitter?: string | null;
  };
}) {
  const items = LINKS.filter((l) => user[l.key as keyof typeof user]);
  if (items.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((l) => {
        const raw = user[l.key as keyof typeof user] as string;
        return (
          <a
            key={l.key}
            href={l.href(raw)}
            target="_blank"
            rel="noreferrer"
          >
            <Badge variant="mutual">{l.label}</Badge>
          </a>
        );
      })}
    </div>
  );
}
