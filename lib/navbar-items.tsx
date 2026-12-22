/**
 * `key` indexes into the `nav` namespace of the message catalogues; `uri` is
 * the locale-agnostic path (the Link from @/i18n/navigation adds the prefix).
 */
export const NavbarItems: { key: string; uri: string; }[] = [
    { key: 'uitlaatservice', uri: '/uitlaatservice' },
    { key: 'opvang', uri: '/opvang' },
    { key: 'dagopvang', uri: '/dagopvang' },
    { key: 'northernInuit', uri: '/northern-Inuit-dog' },
    { key: 'casting', uri: '/casting' },
    { key: 'news', uri: '/news' },
]

/** The service a visitor is reading about, for pages that are about just one. */
const SERVICE_BY_PATH: Record<string, string> = {
    '/opvang': 'opvang',
    '/dagopvang': 'opvang',
    '/northern-Inuit-dog': 'puppy',
    '/casting': 'casting',
};

/**
 * Where the sign-up buttons in the site's own chrome point. The form shows other
 * questions per service, so the button ticks the service of the page it is on
 * rather than always the walking service.
 */
export const signupHref = (pathname: string) =>
    `/aanmelden?service=${SERVICE_BY_PATH[pathname] ?? 'uitlaten'}`;
