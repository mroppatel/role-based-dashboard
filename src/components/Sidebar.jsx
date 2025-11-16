import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

export default function Sidebar({ open, setOpen }) {
  const user = useSelector((s) => s.auth.user);
  const { t } = useTranslation();

  return (
    <aside
      className={`
        fixed md:static top-0 left-0 h-full w-64
        bg-white dark:bg-slate-800 border-r p-4 z-50
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}
    >
      <nav className="space-y-2 mt-10 md:mt-0">
        <NavLink
          to="/dashboard"
          onClick={() => setOpen(false)}
          className={({ isActive }) => (isActive ? "font-bold block" : "block")}
        >
          {t("dashboard")}
        </NavLink>

        {user?.role === "admin" && (
          <NavLink
            to="/users"
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? "font-bold block" : "block")}
          >
            {t("users")}
          </NavLink>
        )}

        <NavLink
          to="/products"
          onClick={() => setOpen(false)}
          className={({ isActive }) => (isActive ? "font-bold block" : "block")}
        >
          {t("products")}
        </NavLink>

        {user?.role === "admin" && (
          <NavLink
            to="/settings"
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? "font-bold block" : "block")}
          >
            {t("settings")}
          </NavLink>
        )}
      </nav>
    </aside>
  );
}
