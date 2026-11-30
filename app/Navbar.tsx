"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { AiFillBug } from "react-icons/ai";
import classnames from "classnames";
import { useSession } from "next-auth/react";
import { Box, Container, Flex } from "@radix-ui/themes";

const links = [
  { label: "Dashboard", href: "/" },
  { label: "Issues", href: "/issues" },
];

const Navbar = () => {
  // "loading" while the session is fetched, then "authenticated" or "unauthenticated".
  const { status } = useSession();

  return (
    // Tailwind v4's border uses currentColor by default, so set the gray explicitly.
    <nav className="border-b border-zinc-200 mb-5 px-5 py-3">
      <Container>
        <Flex justify="between" align="center">
          <Flex align="center" gap="3">
            <Link href="/">
              <AiFillBug />
            </Link>
            {/* usePathname() isn't known ahead of time on dynamic routes like
              /issues/[id], so cacheComponents requires reading it inside
              <Suspense>. The fallback is the same links without highlighting. */}
            <Suspense fallback={<NavLinks currentPath={null} />}>
              <CurrentNavLinks />
            </Suspense>
          </Flex>
          <Box className="text-zinc-500 hover:text-zinc-800 transition-colors">
            {status === "authenticated" && (
              <Link href="/api/auth/signout">Log out</Link>
            )}
            {status === "unauthenticated" && (
              <Link href="/api/auth/signin">Login</Link>
            )}
          </Box>
        </Flex>
      </Container>
    </nav>
  );
};

const CurrentNavLinks = () => <NavLinks currentPath={usePathname()} />;

const NavLinks = ({ currentPath }: { currentPath: string | null }) => {
  return (
    <ul className="flex space-x-6 ">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={classnames({
              "text-zinc-900": link.href === currentPath,
              "text-zinc-500": link.href !== currentPath,
              "hover:text-zinc-800 transition-colors": true,
            })}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Navbar;
