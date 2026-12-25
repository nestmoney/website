"use client";

import { usePathname } from "next/navigation";

export default function HomeOnly({ children }: { children: React.ReactNode }) {
    return usePathname() === "/" ? children : null;
}