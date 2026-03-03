"use client";

import ThemeDropDown from "./ThemeDropdown";

export default function AppearanceSettings() {
  return (
    <div className="rounded-lg  bg-background p-6">
      <span className="text-lg font-semibold">Appearance</span>
      <p className="text-sm text-muted-foreground mb-4">
        Customize how Codingsprints looks on your device.
      </p>

      <div className="rounded-lg  bg-background p-4">
        <ThemeDropDown />
      </div>
    </div>
  );
}
