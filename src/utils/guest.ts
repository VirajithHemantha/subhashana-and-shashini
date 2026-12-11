// Shared helpers for personalised guest names and invitation links.

export const GUEST_PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type GuestPrefix = (typeof GUEST_PREFIXES)[number];

/** Collapse whitespace and drop a leading "Dear" the admin may have typed. */
export function cleanGuestName(name: string): string {
  return name.replace(/\s+/g, ' ').trim().replace(/^dear\s+/i, '').trim();
}

/**
 * Combine prefix + name into the name shown on the invitation.
 * "Dear" is a greeting style, not part of the name, so it adds nothing here.
 */
export function buildDisplayName(prefix: GuestPrefix, rawName: string): string {
  const name = cleanGuestName(rawName);
  if (!name) return '';
  switch (prefix) {
    case 'Family':
      return `${name} and Family`;
    case 'Dear':
      return name;
    default:
      return `${prefix} ${name}`;
  }
}

/** The message greeting always starts with "Dear" exactly once. */
export function buildGreeting(displayName: string): string {
  return `Dear ${displayName} ❤️`;
}

/** {baseURL}/{display name}, safely URL-encoded. */
export function buildInviteLink(baseUrl: string, displayName: string): string {
  return `${baseUrl.replace(/\/+$/, '')}/${encodeURIComponent(displayName)}`;
}

/**
 * Read the guest name from the current URL.
 * Supports /{name} links and the older ?title=&name= links.
 */
export function readInviteeFromLocation(loc: Location = window.location): string {
  const params = new URLSearchParams(loc.search);
  const legacy = `${params.get('title') || ''} ${params.get('name') || ''}`.trim();
  if (legacy) return legacy;

  const segment = loc.pathname.replace(/^\/+|\/+$/g, '');
  if (!segment || segment.includes('/') || segment === 'admin' || segment === 'index.html') return '';

  try {
    return decodeURIComponent(segment).replace(/\s+/g, ' ').trim().slice(0, 80);
  } catch {
    return '';
  }
}
