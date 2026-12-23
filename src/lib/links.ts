// Sites I run, and my GitHub. Links to them keep the referrer so their analytics see the visit came from here.
const OWN_HOSTS = ["aaronye.dev", "a4ye.github.io"];
const GITHUB_USER = "a4ye";

function isOwnSite(href: string): boolean {
    const { hostname, pathname } = new URL(href, "https://aaronye.dev");
    if (hostname === "github.com") return pathname.split("/")[1] === GITHUB_USER;
    return OWN_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));
}

/** The rel for a link that opens in a new tab. Other sites do not get the referrer. */
export function newTabRel(href: string): string {
    return isOwnSite(href) ? "noopener" : "noopener noreferrer";
}
