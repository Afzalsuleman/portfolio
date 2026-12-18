export interface NavItem {
  label: string;
  href: string;
}

export const navbarConfig = {
  navItems: [
    { label: 'Work', href: '/projects' },
    { label: 'Experience', href: '/work-experience' },
    { label: 'Writing', href: '/blog' },
    { label: 'Résumé', href: '/resume' },
  ] as NavItem[],
};
