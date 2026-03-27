"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC } from "react";
import { Accordion, AccordionItem } from "@heroui/react";
import { useUser } from "@clerk/nextjs";
import { disallowedOrgs } from "@/config/disallowedOrgs";

type RegularNavItem = {
  name: string;
  path: string;
  disallowedOrgs?: string[];
};

type SubmenuNavItem = {
  name: string;
  submenu: RegularNavItem[];
  disallowedOrgs?: string[];
};

type NavItem = RegularNavItem | SubmenuNavItem;

const Sidebar: FC = () => {
  const { user } = useUser();

  const pathName = usePathname();
  const adminOrg = user?.organizationMemberships[0]?.organization?.name || "";

  const navItems: NavItem[] = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      // disallowedOrgs: ["Inlife"],
      disallowedOrgs: disallowedOrgs.dashboard,
    },
    {
      name: "User",
      path: "/admin/user",
      // disallowedOrgs: ["NORSU-NAPU", "NOSUFFA"],
      disallowedOrgs: disallowedOrgs.user,
    },
    {
      name: "Employer",
      path: "/admin/employer",
      // disallowedOrgs: ["NORSU-NAPU", "NOSUFFA", "Pocketlabs", "Inlife"],
      disallowedOrgs: disallowedOrgs.employer,
    },
    {
      name: "Setting",
      submenu: [
        { name: "Domain", path: "/admin/domain" },
        {
          name: "Featured Video",
          path: "/admin/featured-video",
        },
      ],
      // disallowedOrgs: ["NORSU-NAPU", "NOSUFFA", "Pocketlabs", "Inlife"],
      disallowedOrgs: disallowedOrgs.settings,
    },
  ];

  const isAllowed = (item: { disallowedOrgs?: string[] }) => {
    return !item.disallowedOrgs?.includes(adminOrg ?? "");
  };

  const renderRegularItem = (item: RegularNavItem) => {
    if (!isAllowed(item)) return null;

    const isActive = pathName === item.path;

    return (
      <li key={item.name}>
        <Link
          href={item.path}
          className={`block px-3 py-2 rounded-md text-sm ${
            isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200"
          }`}
        >
          {item.name}
        </Link>
      </li>
    );
  };

  const renderSubmenuItem = (item: SubmenuNavItem) => {
    if (!isAllowed(item)) return null;

    const isAnySubItemActive = item.submenu.some(
      (subItem) => pathName === subItem.path,
    );

    return (
      <li key={item.name}>
        <Accordion
          defaultSelectedKeys={
            isAnySubItemActive ? new Set([item.name]) : new Set([])
          }
        >
          <AccordionItem
            key={item.name}
            title={<span className="px-1 text-sm">{item.name}</span>}
            textValue="text"
          >
            <ul className="ml-2 -mt-2 space-y-1">
              {item.submenu.map((subItem) => {
                const isSubActive = pathName === subItem.path;
                return (
                  <li key={subItem.name}>
                    <Link
                      href={subItem.path}
                      className={`block px-3 py-2 rounded-md text-sm ${
                        isSubActive
                          ? "bg-blue-500 text-white"
                          : "hover:bg-gray-200"
                      }`}
                    >
                      {subItem.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </AccordionItem>
        </Accordion>
      </li>
    );
  };

  return (
    <div className="w-2/12 p-4 shadow-md bg-slate-100">
      <h3 className="mb-4 font-semibold text-md">Admin Panel</h3>
      <ul className="">
        {navItems.map((item) =>
          "submenu" in item ? renderSubmenuItem(item) : renderRegularItem(item),
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
