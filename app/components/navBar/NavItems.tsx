import { getAllData } from "@/app/page";
import Link from "next/link";
import logo from "@/app/img/logo-icon.png";
import Marque from "./marque";
import BanglaDate from "../banglaDate/banglaDate";
import Image from "next/image";
import AuthNav from "./AuthNav";
import LinkTags from "./LinkTags";
import { Suspense } from "react";

interface NavItem {
  name: string;
  slug: string;
  icon: string;
}

export default async function NavItems() {
  const getData = await getAllData();
  const navItems: NavItem[] = [
    ...new Map<string, NavItem>(
      (getData ?? []).map((item: any) => [
        String(item.category),
        {
          name: String(item.categoryNameBn ?? ""),
          slug: String(item.category ?? ""),
          icon: String(item.categoryIcon || "📦"),
        },
      ]),
    ).values(),
  ];

  return (
    <main className="bg-white">
      <div className="container mx-auto">
        <div className="flex justify-between items-center p-4">
          <div className="logo flex items-center gap-5">
            <span>
              <Image src={logo} width={30} className="text-2xl" alt="logo" />
            </span>
            <div>
              <h1 className="text-[16px] md:text-2xl font-bold">
                <Link href={"/"}>BazarDhor</Link>
              </h1>
              <p className="text-[11px]">
                <BanglaDate />
              </p>
            </div>
          </div>
          {
            // navbar authenticate
            <AuthNav />
          }
        </div>

        <div className="menu-items overflow-x-auto">
          <Suspense fallback={<div>Loading...</div>}>
            <LinkTags navItems={navItems} />
          </Suspense>
        </div>
      </div>

      <div className="marquee-text flex gap-3 py-2 bg-gray-100">
        <Marque />
      </div>
    </main>
  );
}
