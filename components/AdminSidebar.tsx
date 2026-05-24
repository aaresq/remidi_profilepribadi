"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { removeCookie } from "@/lib/client-cookies";

const NAV_ITEMS = [
  {
    group: "Overview",
    items: [
      { href: "/admin/dashboard", label: "Biodata", icon: "꩜" },
  
    ],
  },
  {
    group: "Management",
    items: [
     
      { href: "/admin/settings", label: "Settings", icon: "𖤓" },
    ],
  },
];

export default function AdminSidebar({
  children,
}: {
  children: React.ReactNode;
}) {

  const [open, setOpen] = useState(false);

  const logout = () => {
    removeCookie("token");
    window.location.href = "/admin/login";
  };

  return (
    <>
      <style>{`

        .sidebar {
          backdrop-filter: blur(20px);

          background: linear-gradient(
            180deg,
            rgba(93, 173, 226, 0.88) 0%,
            rgba(127, 179, 213, 0.82) 45%,
            rgba(108, 52, 131, 0.92) 100%
          );

          border-right: 1px solid rgba(255,255,255,0.12);

          box-shadow:
            0 8px 30px rgba(108, 52, 131, 0.25),
            inset 0 1px 0 rgba(255,255,255,0.08);
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          margin-top: 4px;
          border-radius: 14px;

          font-size: 14px;
          font-weight: 500;

          color: rgba(255,255,255,0.82);

          transition: all 0.25s ease;
        }

        .nav-item:hover {
          background: rgba(255,255,255,0.12);
          color: white;
          transform: translateX(4px);
        }

        .nav-item.active {
          background: rgba(255,255,255,0.18);

          color: white;

          backdrop-filter: blur(12px);

          border: 1px solid rgba(255,255,255,0.1);

          box-shadow:
            0 4px 14px rgba(0,0,0,0.08),
            inset 0 1px 0 rgba(255,255,255,0.08);
        }

        .group-label {
          font-size: 10px;

          color: rgba(255,255,255,0.5);

          padding: 16px 14px 6px;

          text-transform: uppercase;

          letter-spacing: 0.15em;
        }

        .logout {
          margin-top: 10px;

          padding: 11px;

          border-radius: 14px;

          background: rgba(255,255,255,0.1);

          color: rgba(255,255,255,0.85);

          text-align: center;

          cursor: pointer;

          transition: 0.25s;

          border: 1px solid rgba(255,255,255,0.08);

          backdrop-filter: blur(12px);
        }

        .logout:hover {
          background: rgba(255,255,255,0.18);

          color: white;

          transform: translateY(-2px);
        }

      `}</style>

      {/* MOBILE BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="
          md:hidden
          fixed
          top-4
          left-4
          z-50

          bg-white/10
          backdrop-blur-xl

          text-white

          px-3
          py-2

          rounded-xl

          border
          border-white/10

          shadow-lg
        "
      >
        {open ? "✕" : "☰"}
      </button>

      {/* SIDEBAR */}
      <aside
        className={`
          sidebar
          fixed
          top-0
          left-0
          h-full
          w-64
          z-40
          p-4
          transition-transform
          duration-300

          ${
            open
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >

        {/* HEADER */}
        <div className="mb-8">

          <h1 className="
            text-white
            font-bold
            text-xl
            tracking-wide
          ">
            ✦ WELCOME, USER!
          </h1>

          <p className="
            text-xs
            text-white/70
            mt-1
          ">
            Dashboard Panel
          </p>

        </div>

        {/* NAVIGATION */}
        {NAV_ITEMS.map((group) => (
          <div key={group.group}>

            <div className="group-label">
              {group.group}
            </div>

            {group.items.map((item) => (
              <NavItem key={item.href} {...item} />
            ))}

          </div>
        ))}

        {/* FOOTER */}
        <div className="absolute bottom-4 left-4 right-4">

          <div className="
            bg-white/10
            backdrop-blur-xl

            border
            border-white/10

            p-4
            rounded-2xl

            mb-3

            shadow-lg
          ">

            <p className="
              font-semibold
              text-white
              text-sm
            ">
              Administrator
            </p>

            <p className="
              text-xs
              text-white/70
              mt-1
            ">
              Superadmin
            </p>

          </div>

          <div className="logout" onClick={logout}>
            Logout
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main
        className="
          md:ml-64
          min-h-screen
          p-4

          bg-gradient-to-br
          from-[#dbefff]
          via-[#f3ecff]
          to-[#f8eaff]
        "
      >
        {children}
      </main>
    </>
  );
}

function NavItem({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: string;
}) {

  const pathname = usePathname();

  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`nav-item ${active ? "active" : ""}`}
    >

      <span className="text-lg">
        {icon}
      </span>

      {label}

    </Link>
  );
}