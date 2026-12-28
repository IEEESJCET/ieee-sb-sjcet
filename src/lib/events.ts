import {
  normalizeEventKey,
  ORDERED_EVENTS,
  type EventItem,
} from "@/config/events";
import {
  SOCIETIES,
  SOCIETY_SLUGS,
  type SocietySlug,
} from "@/config/societies";
import {
  getDirectoryMediaItems,
  readDirectoryFallbackImage,
} from "@/lib/media-directory";

function inferSocietiesFromFilename(filename: string): SocietySlug[] {
  const normalized = normalizeEventKey(filename);
  const compact = normalized.replace(/\s+/g, "");
  const tokens = normalized.split(" ").filter(Boolean);
  const matched = new Set<SocietySlug>();

  for (const slug of SOCIETY_SLUGS) {
    if (tokens.includes(slug)) {
      matched.add(slug);
    }
  }

  if (/(?:^|\s)synora(?:\s|\d|$)/.test(normalized)) {
    matched.add("comsoc");
  }
  if (
    normalized.includes("after hours") ||
    normalized.includes("after hour") ||
    compact.includes("afterhours")
  ) {
    matched.add("cs");
    matched.add("wie");
  }
  if (/(?:^|\s)elite(?:\s|\d|$)/.test(normalized)) {
    matched.add("wie");
    matched.add("cs");
  }
  if (
    /(?:^|\s)(?:infomatica|informatica|infornatica|informatyka)(?:\s|\d|$)/.test(
      normalized
    )
  ) {
    matched.add("cs");
  }
  if (/(?:^|\s)herizon(?:\s|\d|$)/.test(normalized)) {
    matched.add("wie");
  }
  if (normalized.includes("ethical hacking")) {
    matched.add("cs");
  }
  if (
    normalized.includes("beyond robotics") ||
    normalized.includes("al robotics") ||
    normalized.includes("ai robotics")
  ) {
    matched.add("ras");
  }
  if (normalized.includes("beyond device")) {
    matched.add("ias");
  }
  if (normalized.includes("ai smart management")) {
    matched.add("pes");
  }

  return Array.from(matched);
}

function findMatchingMedia(
  event: EventItem,
  mediaItems: Awaited<ReturnType<typeof getDirectoryMediaItems>>,
  matchedIds: Set<string>
) {
  const targetKey = normalizeEventKey(event.key || event.title);
  const compactTargetKey = targetKey.replace(/\s+/g, "");

  const exactMatch = mediaItems.find((media) => {
    if (matchedIds.has(media.id)) return false;
    const rawKey = normalizeEventKey(media.id);
    return rawKey === targetKey || rawKey.replace(/\s+/g, "") === compactTargetKey;
  });

  if (exactMatch) {
    matchedIds.add(exactMatch.id);
    return exactMatch;
  }

  const prefixedMatch = mediaItems.find((media) => {
    if (matchedIds.has(media.id)) return false;
    const strippedPrefixKey = normalizeEventKey(media.id).replace(/^\d+\s+/, "");
    return (
      strippedPrefixKey === targetKey ||
      strippedPrefixKey.replace(/\s+/g, "") === compactTargetKey
    );
  });

  if (prefixedMatch) {
    matchedIds.add(prefixedMatch.id);
    return prefixedMatch;
  }

  return undefined;
}

const EXCLUDED_EVENT_KEYS = new Set(["synora 16"]);

export async function getEventItems(): Promise<EventItem[]> {
  const mediaItems = (
    await getDirectoryMediaItems({
      folder: "events",
      apiFallbackPath: "/api/events/image",
      defaultAlt: "IEEE SB SJCET Event",
    })
  ).filter((media) => !EXCLUDED_EVENT_KEYS.has(normalizeEventKey(media.id)));

  const matchedIds = new Set<string>();

  const orderedItems: EventItem[] = ORDERED_EVENTS.map((event) => {
    const matched = findMatchingMedia(event, mediaItems, matchedIds);
    const societies =
      event.societies && event.societies.length > 0
        ? event.societies
        : inferSocietiesFromFilename(matched?.id || event.key || event.title);
    return {
      ...event,
      image: matched?.image || event.image,
      alt: event.alt || `${event.title} — IEEE SB SJCET`,
      ...(societies.length > 0 ? { societies } : {}),
    };
  });

  const extraItems: EventItem[] = mediaItems
    .filter((media) => !matchedIds.has(media.id))
    .map((media) => {
      const societies = inferSocietiesFromFilename(media.id);
      const societyLabel = societies
        .map((slug) => SOCIETIES[slug]?.shortName)
        .filter(Boolean)
        .join(" & ");

      return {
        id: media.id,
        title: media.title || "IEEE SB SJCET Event",
        subtitle: societyLabel ? `IEEE SB SJCET • ${societyLabel}` : "IEEE SB SJCET",
        eventType: "IEEE SB SJCET Event",
        description:
          "An event organized by IEEE Student Branch SJCET Palai bringing students together to learn, collaborate, and innovate.",
        image: media.image,
        alt: media.alt,
        ...(societies.length > 0 ? { societies } : {}),
      };
    });

  return [...orderedItems, ...extraItems];
}

export async function getSocietyEvents(slug: SocietySlug): Promise<EventItem[]> {
  const items = await getEventItems();
  return items.filter((event) => event.societies?.includes(slug));
}

export async function readFallbackEventImage(
  filename: string
): Promise<{ data: Buffer; contentType: string } | null> {
  return readDirectoryFallbackImage("events", filename);
}
