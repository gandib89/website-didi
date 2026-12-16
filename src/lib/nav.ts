// Same items, labels and order as the original dctbangkok.com navbar.
export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/programmes', label: 'Programs' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/partners', label: 'Partnerships' },
  { to: '/tours', label: 'Tours & Experience' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/insights', label: 'Blogs' },
] as const

export const navLabel = (to: string) => NAV.find((n) => n.to === to)!.label
