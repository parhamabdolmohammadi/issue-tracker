"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { AiFillBug } from "react-icons/ai";
import classnames from "classnames";

const links = [
  { label: "Dashboard", href: "/" },
  { label: "Issues", href: "/issues" },
];

const Navbar = () => {
  return (
    <nav className="flex space-x-6 border-b mb-5 px-5 h-14 items-center">
      <Link href="/">
        <AiFillBug />
      </Link>
      {/* usePathname() isn't known ahead of time on dynamic routes like
          /issues/[id], so cacheComponents requires reading it inside
          <Suspense>. The fallback is the same links without highlighting. */}
      <Suspense fallback={<NavLinks currentPath={null} />}>
        <CurrentNavLinks />
      </Suspense>
    </nav>
  );
};

const CurrentNavLinks = () => <NavLinks currentPath={usePathname()} />;

const NavLinks = ({ currentPath }: { currentPath: string | null }) => {
  return (
    <ul className="flex space-x-6 ">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={classnames({
            "text-zinc-900": link.href === currentPath,
            "text-zinc-500": link.href !== currentPath,
            "hover:text-zinc-800 transition-colors": true,
          })}
        >
          {link.label}
        </Link>
      ))}
    </ul>
  );
};

export default Navbar;
