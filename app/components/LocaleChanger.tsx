"use function";
"use client";

import React, { useState } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import "../globals.css";

function LocaleChanger() {
  const router = useRouter();
  const locale = useLocale();
  const [selectedLocale, setSelectedLocale] = useState(locale);

  const handleLanguageChange = (newLocale: string) => {
    setSelectedLocale(newLocale);

    // Set the cookie value (can use native document.cookie or an external utility like js-cookie)
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;

    // Refresh the router to pull fresh server translations mapped to the new cookie
    router.refresh();
  };

  return (
    <select
      className="rounded-sm p-1 bg-(--background) text-(--foreground) cursor-pointer"
      name="language"
      id="language"
      onChange={(e) => handleLanguageChange(e.target.value)}
      value={selectedLocale}
    >
      <option value="en">ENG</option>
      <option value="tr">TR</option>
    </select>
  );
}

export default LocaleChanger;
