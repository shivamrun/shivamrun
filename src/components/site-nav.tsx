"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const pages = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
];

export function SiteNav() {
  const pathname = usePathname();
  let section = pathname;
  if (pathname?.startsWith("/posts/")) section = "/writing";
  if (pathname?.startsWith("/projects/")) section = "/projects";

  return (
    <NavigationMenu aria-label="Primary">
      <NavigationMenuList className="flex-wrap justify-start">
        {pages.map(({ href, label }) => (
          <NavigationMenuItem key={href}>
            <NavigationMenuLink
              aria-current={
                pathname === href
                  ? "page"
                  : section === href
                    ? "location"
                    : undefined
              }
              className="px-2 [&[aria-current]]:underline"
              current={pathname === href}
              render={<Link href={href} />}
            >
              {label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
