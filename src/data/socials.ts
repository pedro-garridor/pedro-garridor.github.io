export interface Red {
  name: string;
  icon: string;
  href: string;
  handle: string; // shown as text in /contact
}

export const socials: Red[] = [
  { name: 'GitHub',   icon: 'fa6-brands:github',   href: 'https://github.com/pedro-garridor',              handle: 'github.com/pedro-garridor' },
  { name: 'LinkedIn', icon: 'fa6-brands:linkedin', href: 'https://www.linkedin.com/in/pedro-garrido-rodríguez/',     handle: 'linkedin.com/in/pedro-garrido-rodríguez/' },
  { name: 'ORCID',    icon: 'fa6-brands:orcid',    href: 'https://orcid.org/0000-0003-3447-248X',      handle: '0000-0003-3447-248X' },
  { name: 'Bluesky',  icon: 'fa6-brands:bluesky',  href: 'https://bsky.app/profile/pedro-garridor.bsky.social', handle: '@pedro-garridor.bsky.social' },
  { name: 'Mastodon', icon: 'fa6-brands:mastodon', href: 'https://genomic.social/@pedro_garridor',    handle: '@pedro_garridor@genomic.social' },
  { name: 'Twitter',  icon: 'fa6-brands:twitter',  href: 'https://twitter.com/pedro_garridor',             handle: '@pedro_garridor' },
];