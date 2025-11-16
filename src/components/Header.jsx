import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice";
import { useTranslation } from "react-i18next";

export default function Header({ setOpen }) {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const { t, i18n } = useTranslation();

  const changeLang = (l) => {
    i18n.changeLanguage(l);
    localStorage.setItem("lang", l);
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <header className="flex items-center justify-between p-4 border-b bg-white dark:bg-slate-800">
      <div className="flex items-center space-x-3">
        <button className="md:hidden text-xl" onClick={() => setOpen((x) => !x)}>
          ☰
        </button>
        <div className="font-bold">RB Dashboard</div>
      </div>

      <div className="flex items-center space-x-3 ">
        <select
          onChange={(e) => changeLang(e.target.value)}
          defaultValue={localStorage.getItem("lang") || "en"}
          className="dark:bg-slate-800"
        >
          <option value="en">EN</option>
          <option value="es">ES</option>
        </select>

        <button onClick={toggleTheme} title="Toggle theme">
          🌓
        </button>

        {user && (
          <div className="px-3 py-1 border rounded">
            {user.name} ({user.role})
          </div>
        )}

        {user && (
          <button
            onClick={() => dispatch(logout())}
            className="px-3 py-1 bg-red-600 text-white rounded"
          >
            {t("logout")}
          </button>
        )}
      </div>
    </header>
  );
}
