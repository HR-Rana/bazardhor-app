"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  slug: string;
  icon: string;
}

export default function LinkTags({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();

  return (
    <div className="menu-items overflow-x-auto">
      <div className="flex items-center gap-2 min-w-[750px] py-1">
        {navItems?.map((item) => {
          const href = `/category/${item.slug}`;
          const isActive = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={item.slug}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap flex items-center gap-1.5 ${
                isActive
                  ? "bg-emerald-600 text-white shadow-sm font-semibold ring-1 ring-emerald-700"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
