"use client";
import { createContext, useContext, type ReactNode } from "react";
const SponsorContext = createContext({ openSponsor: () => {} });
/** Compatibility context for optional features; fundraising is disabled in this release. */
export function SponsorProvider({ children }: { children: ReactNode }) {
    return <SponsorContext.Provider value={{ openSponsor: () => {} }}>{children}</SponsorContext.Provider>;
}
export function useSponsor() {
    return useContext(SponsorContext);
}
