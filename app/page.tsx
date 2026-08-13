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
    <div>
      <main className="min-h-full bg-(--background)">
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="rounded-sm p-1 hover:bg-(--btn-hover) cursor-pointer text-(--foreground)"
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
        <LocaleChanger />
        <p className="text-(--foreground)">{t("text")}</p>
      </main>
    </div>
  );
}
