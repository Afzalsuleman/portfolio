export interface NavItem {
  label: string;
  href: string;
}

export const navbarConfig = {
  mark: 'AS', // initials box in the header
  wordmark: 'Systems',
  subtitle: 'Field Notes',
  navItems: [
    { label: 'Work', href: '/projects' },
    { label: 'Experience', href: '/work-experience' },
    { label: 'Writing', href: '/blog' },
    { label: 'Resume', href: '/resume' },
  ] as NavItem[],
};
