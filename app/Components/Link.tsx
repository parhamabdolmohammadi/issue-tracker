import NextLink from "next/link";
import { Link as RadixLink } from "@radix-ui/themes";

interface Props {
  href: string;
  children: string;
}

// Radix styling + Next.js client-side navigation.
// `asChild` makes RadixLink pass its styles to NextLink's <a> instead of
// rendering its own, which replaces the deprecated `legacyBehavior`.
const Link = ({ href, children }: Props) => {
  return (
    <RadixLink asChild>
      <NextLink href={href}>{children}</NextLink>
    </RadixLink>
  );
};

export default Link;
