"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import LocaleChanger from "./components/LocaleChanger";

export default function Home() {
  const [theme, setTheme] = useState("light");
  const t = useTranslations();

  useEffect(() => {
    const systemTheme = localStorage.getItem("theme");
    if (systemTheme === "dark") setTheme("dark");
  }, []);

  useEffect(() => {
    const bodyElement = document.body;
    if (theme === "dark") {
      localStorage.setItem("theme", "dark");
      bodyElement.classList.remove("light");
      bodyElement.classList.add("dark");
    } else if (theme === "light") {
      localStorage.setItem("theme", "light");
      bodyElement.classList.remove("dark");
      bodyElement.classList.add("light");
    }
    console.log("Theme: ", document.body.classList);
  }, [theme]);

  return (
    <div className="transition-all duration-400 bg-(--background) m-2">
      <header className="flex justify-between content-center text-(--foreground) border-(--foreground)/50 border-1 rounded-sm px-3 py-1">
        <div className="flex align-center p-1 border-0 border-red-500">
          <h1 className="text-sm sm:text-lg">
            <b>MUSTAFA TÜRKALP</b>
          </h1>
        </div>

        <div className="flex border-green-500 border-0">
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="rounded-sm p-1 hover:bg-(--btn-hover) cursor-pointer"
          >
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
          <LocaleChanger />
        </div>
      </header>

      <main className="flex h-[87dvh]">
        <p className="text-(--foreground)">{t("text")}</p>
      </main>

      <footer className="text-(--foreground)">© 2026 Mustafa Türkalp</footer>
    </div>
  );
}
