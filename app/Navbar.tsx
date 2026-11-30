"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { AiFillBug } from "react-icons/ai";
import classnames from "classnames";
import { useSession } from "next-auth/react";
import { Skeleton } from "@/app/Components";
import {
  Avatar,
  Box,
  Container,
  DropdownMenu,
  Flex,
  Text,
} from "@radix-ui/themes";

const Navbar = () => {
  return (
    // Tailwind v4's border uses currentColor by default, so set the gray explicitly.
    <nav className="border-b border-zinc-200 mb-5 px-5 py-3">
      <Container>
        <Flex justify="between" align="center">
          <Flex align="center" gap="3">
            <Link href="/">
              <AiFillBug />
            </Link>
            <NavLinks />
          </Flex>
          <AuthStatus />
        </Flex>
      </Container>
    </nav>
  );
};

const links = [
  { label: "Dashboard", href: "/" },
  { label: "Issues", href: "/issues" },
];

const NavLinks = () => {
  // usePathname() isn't known ahead of time on dynamic routes like
  // /issues/[id], so cacheComponents requires reading it inside <Suspense>.
  // The fallback is the same links without highlighting.
  return (
    <Suspense fallback={<NavLinkList currentPath={null} />}>
      <CurrentNavLinks />
    </Suspense>
  );
};

const CurrentNavLinks = () => <NavLinkList currentPath={usePathname()} />;

const NavLinkList = ({ currentPath }: { currentPath: string | null }) => {
  return (
    <ul className="flex space-x-6">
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

const AuthStatus = () => {
  // "loading" while the session is fetched, then "authenticated" or "unauthenticated".
  const { status, data: session } = useSession();

  // Placeholder roughly the size of the "Login" link while the session loads.
  if (status === "loading") return <Skeleton width="3rem" />;

  if (status === "unauthenticated")
    return (
      <Link
        href="/api/auth/signin"
        className="text-zinc-500 hover:text-zinc-800 transition-colors"
      >
        Login
      </Link>
    );

  return (
    <Box>
      <DropdownMenu.Root>
        {/* Avatar passes the trigger's click handler to its inner <img>,
            which isn't rendered when the "?" fallback shows. Wrapping it
            in a button keeps the menu clickable either way. */}
        <DropdownMenu.Trigger>
          <button className="cursor-pointer rounded-full">
            <Avatar
              src={session!.user?.image ?? undefined}
              fallback="?"
              size="2"
              radius="full"
              // Google's image server can refuse requests that send a Referer header.
              referrerPolicy="no-referrer"
            />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>
            <Text size="2">{session!.user?.email}</Text>
          </DropdownMenu.Label>
          {/* asChild makes the whole menu item the link. */}
          <DropdownMenu.Item asChild>
            <Link href="/api/auth/signout">Log out</Link>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </Box>
  );
};

export default Navbar;
