"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function Searching({ value, onChange }: Props) {
  return (
    <div className="relative w-full max-w-md mb-10 font-SFPro">
      <Input
        placeholder="Search categories (HTML, CSS, JS...)"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 h-11 rounded-2xl bg-secondary border-3 border-blue-300 "
      />
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground " />
    </div>
  );
}
