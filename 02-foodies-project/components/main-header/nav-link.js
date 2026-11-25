'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import classes from './nav-link.module.css';

function isLinkActive(pathname, href) {
  if (href === '/') {
    return pathname === '/';
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const isActive = pathname && isLinkActive(pathname, href);

  return (
    <Link
      href={href}
      className={
        isActive ? `${classes.link} ${classes.active}` : classes.link
      }
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </Link>
  );
}
