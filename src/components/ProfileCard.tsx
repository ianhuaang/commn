import { Badge } from "./ui/Badge";
import { SquareImage } from "./SquareImage";
import {
  PROMPT_OPTIONS,
  SEARCH_STATUS_LABELS,
  SEARCH_SITUATION_LABELS,
} from "@/lib/constants";

export type FeedProfile = {
  id: string;
  firstName: string;
  age: number;
  photoUrl: string;
  searchStatus: string;
  searchSituation: string;
  neighborhoods: string[];
  moveInStart: string | null;
  moveInEnd: string | null;
  budgetMin: number | null;
  budgetMax: number | null;
  roomType: string | null;
  prompts: { promptKey: string; response: string }[];
  mutualNames: string[];
  mutualCount: number;
};

function formatRoomType(rt: string | null) {
  if (!rt) return null;
  return rt
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDateRange(start: string | null, end: string | null) {
  if (!start && !end) return "Flexible";
  const fmt = (s: string) =>
    new Date(s).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  if (start && end) return `${fmt(start)} – ${fmt(end)}`;
  return start ? `From ${fmt(start)}` : `By ${fmt(end!)}`;
}

export function ProfileCard({ profile }: { profile: FeedProfile }) {
  const status = SEARCH_STATUS_LABELS[profile.searchStatus];
  const situation = SEARCH_SITUATION_LABELS[profile.searchSituation];
  const promptLabel = (key: string) =>
    PROMPT_OPTIONS.find((p) => p.key === key)?.label ?? key;

  return (
    <article className="pb-28">
      <header className="space-y-3 px-4 pt-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-3xl font-semibold tracking-tight">
            {profile.firstName}, {profile.age}
          </h2>
          {status && (
            <Badge variant="status">
              {status.emoji} {status.label}
            </Badge>
          )}
        </div>

        <section className="rounded-2xl border-2 border-accent/30 bg-accent-light/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            Mutual connections
          </p>
          {profile.mutualNames.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.mutualNames.map((name) => (
                <Badge key={name} variant="mutual">
                  {name}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-muted">No mutuals in your network yet</p>
          )}
          <p className="mt-2 text-sm font-medium text-accent">
            {profile.mutualCount > 0
              ? `${profile.mutualCount} shared contact${profile.mutualCount === 1 ? "" : "s"}`
              : "Sync contacts to discover mutuals"}
          </p>
        </section>

        {situation && <Badge variant="situation">{situation}</Badge>}
      </header>

      <div className="mx-4 mt-4 overflow-hidden rounded-3xl bg-border">
        <SquareImage
          src={profile.photoUrl}
          alt={profile.firstName}
          size={400}
          className="rounded-3xl"
          priority
        />
      </div>

      {profile.prompts[0] && (
        <div className="mx-4 mt-4 rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="text-sm text-muted">{promptLabel(profile.prompts[0].promptKey)}</p>
          <p className="mt-1 text-lg leading-snug">{profile.prompts[0].response}</p>
        </div>
      )}

      <div className="mx-4 mt-4 flex flex-wrap gap-2">
        {profile.neighborhoods.map((n) => (
          <Badge key={n}>{n}</Badge>
        ))}
        <Badge>{formatDateRange(profile.moveInStart, profile.moveInEnd)}</Badge>
        {profile.budgetMin != null && profile.budgetMax != null && (
          <Badge>
            ${profile.budgetMin.toLocaleString()}–${profile.budgetMax.toLocaleString()}/mo
          </Badge>
        )}
        {formatRoomType(profile.roomType) && (
          <Badge>{formatRoomType(profile.roomType)}</Badge>
        )}
      </div>

      {profile.prompts.slice(1).map((p, i) => (
        <div key={p.promptKey}>
          <div className="mx-4 mt-6 rounded-2xl border border-border bg-card p-4 shadow-sm">
            <p className="text-sm text-muted">{promptLabel(p.promptKey)}</p>
            <p className="mt-1 text-lg leading-snug">{p.response}</p>
          </div>
          {i === 0 && (
            <div className="mx-4 mt-4 flex aspect-square items-center justify-center rounded-3xl border border-dashed border-border bg-border/40 text-sm text-muted">
              More photos after you match
            </div>
          )}
        </div>
      ))}
    </article>
  );
}
