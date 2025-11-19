"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Headphones, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import { cn } from "@/lib/utils";

import { Banking, Payments, Payroll, Partners, Resources } from "@/lib/data";

type MegaItem = {
  category: string;
  items: { title: string; href: string; badge?: string | null }[];
};

type SimpleItem = { title: string; href: string; flag?: string };

type MenuEntry =
  | {
      label: string;
      type: "dropdown";
      format: "mega";
      data: MegaItem[];
    }
  | {
      label: string;
      type: "dropdown";
      format: "simple";
      data: SimpleItem[];
    }
  | {
      label: string;
      type: "link";
      href: string;
    };

/* -------------------------------------------------------------------------- */
/*                               COUNTRY DROPDOWN                              */
/* -------------------------------------------------------------------------- */

const FlagOptions: SimpleItem[] = [
  { title: "India", href: "#", flag: "/img/IN.svg" },
  { title: "United States", href: "#", flag: "/img/US.png" },
  { title: "United Kingdom", href: "#", flag: "/img/UK.svg" },
  { title: "UAE", href: "#", flag: "/img/UAE.webp" },
];

/* -------------------------------------------------------------------------- */
/*                                  MENU DATA                                  */
/* -------------------------------------------------------------------------- */

const menuConfig: MenuEntry[] = [
  { label: "Payments", type: "dropdown", format: "mega", data: Payments },
  { label: "Banking+", type: "dropdown", format: "mega", data: Banking },
  { label: "Payroll", type: "dropdown", format: "mega", data: Payroll },
  { label: "Partners", type: "dropdown", format: "simple", data: Partners },
  { label: "Resources", type: "dropdown", format: "mega", data: Resources },
  { label: "Pricing", type: "link", href: "#" },
];

const customTriggerStyle = () =>
  cn(
    navigationMenuTriggerStyle(),
    "bg-transparent font-medium text-[15px] hover:bg-transparent hover:text-[#305eff]"
  );

/* -------------------------------------------------------------------------- */
/*                                HEADER COMPONENT                             */
/* -------------------------------------------------------------------------- */

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6 h-[70px] flex items-center justify-between">
        {/* ---------------------------- LEFT SECTION ---------------------------- */}
        <div className="flex items-center gap-8">
          <Link href="/">
            <Image
              src="/img/razorpay-icon.webp"
              alt="Razorpay Logo"
              width={120}
              height={40}
            />
          </Link>

          <div className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList>
                {menuConfig.map((menu) => (
                  <NavigationMenuItem key={menu.label}>
                    {menu.type === "dropdown" ? (
                      <NavigationMenuTrigger className={customTriggerStyle()}>
                        {menu.label}
                      </NavigationMenuTrigger>
                    ) : (
                      <NavigationMenuLink
                        href={menu.href}
                        className={customTriggerStyle()}
                      >
                        {menu.label}
                      </NavigationMenuLink>
                    )}

                    {menu.type === "dropdown" && (
                      <NavigationMenuContent>
                        {menu.format === "mega" ? (
                          <div className="w-[750px] p-6 grid grid-cols-3 gap-6">
                            {menu.data.map((cat) => (
                              <div key={cat.category} className="space-y-3">
                                <h4 className="text-xs font-semibold text-gray-500">
                                  {cat.category}
                                </h4>
                                <ul className="space-y-2">
                                  {cat.items.map((item) => (
                                    <li key={item.title}>
                                      <Link
                                        href={item.href}
                                        className="flex items-center justify-between text-sm text-[#192839] hover:text-[#305eff]"
                                      >
                                        {item.title}
                                        {item.badge && (
                                          <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-green-100 text-green-700">
                                            {item.badge}
                                          </span>
                                        )}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="w-[300px] p-4 space-y-2">
                            {menu.data.map((item) => (
                              <Link
                                key={item.title}
                                href={item.href}
                                className="flex items-center gap-2 text-sm text-[#192839] hover:text-[#305eff]"
                              >
                                {item.flag && (
                                  <Image
                                    src={item.flag}
                                    alt={item.title}
                                    width={20}
                                    height={14}
                                    className="rounded-sm"
                                  />
                                )}
                                {item.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </NavigationMenuContent>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>

        {/* ---------------------------- RIGHT SECTION --------------------------- */}
        <div className="hidden lg:flex items-center gap-5">
          {/* Support Icon */}
          <Button variant="ghost" size="icon" className="hover:bg-transparent">
            <Headphones className="w-5 h-5 text-[#192839]" />
          </Button>

          {/* Country Selector - EXACT RAZORPAY POSITION */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent p-0 hover:bg-transparent">
                  <span className="flex items-center gap-1">
                    <Image
                      src="/img/IN.svg"
                      alt="India Flag"
                      width={24}
                      height={16}
                      className="rounded-sm"
                    />
                  </span>
                </NavigationMenuTrigger>

                <NavigationMenuContent>
                  <div className="w-[200px] p-3 space-y-2">
                    {FlagOptions.map((country) => (
                      <Link
                        key={country.title}
                        href={country.href}
                        className="flex items-center gap-2 text-sm text-[#192839] hover:text-[#305eff]"
                      >
                        <Image
                          src={country.flag!}
                          alt={country.title}
                          width={22}
                          height={16}
                          className="rounded-sm"
                        />
                        {country.title}
                      </Link>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Login */}
          <Button variant="outline" className="border-[#305eff] text-[#305eff]">
            Login
          </Button>

          {/* Sign Up */}
          <Button className="bg-[#305eff] text-white">Sign Up</Button>
        </div>

        {/* ------------------------------ MOBILE MENU --------------------------- */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-7 h-7" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle>Razorpay</SheetTitle>
              </SheetHeader>

              <div className="mt-8 space-y-6">
                {menuConfig.map((menu) => (
                  <div key={menu.label}>
                    <p className="font-semibold text-lg mb-2">{menu.label}</p>

                    {menu.type === "dropdown" && menu.format === "mega" && (
                      <>
                        {menu.data.map((cat) => (
                          <div key={cat.category} className="mb-3">
                            <p className="text-xs font-semibold text-gray-500">
                              {cat.category}
                            </p>
                            <ul className="pl-3 mt-1 space-y-2">
                              {cat.items.map((item) => (
                                <li key={item.title}>
                                  <Link
                                    href={item.href}
                                    className="text-sm text-muted-foreground"
                                  >
                                    {item.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </>
                    )}

                    {menu.type === "dropdown" && menu.format === "simple" && (
                      <ul className="pl-3 space-y-2">
                        {menu.data.map((item) => (
                          <li key={item.title}>
                            <Link
                              href={item.href}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              {item.flag && (
                                <Image
                                  src={item.flag}
                                  alt={item.title}
                                  width={20}
                                  height={14}
                                  className="rounded-xs"
                                />
                              )}
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
