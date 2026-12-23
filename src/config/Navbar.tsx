export interface NavItem {
  label: string;
  href: string;
  /** Left out of the bar on phones, where five links do not fit; the footer links to it. */
  hideOnMobile?: boolean;
}

export const navbarConfig = {
  mark: 'AS', // initials box in the header
  wordmark: 'Systems',
  subtitle: 'Field Notes',
  navItems: [
    { label: 'Work', href: '/projects' },
    { label: 'Experience', href: '/work-experience' },
    { label: 'Writing', href: '/blog', hideOnMobile: true },
    { label: 'Resume', href: '/resume' },
    { label: 'Contact', href: '/contact' },
  ] as NavItem[],
};
