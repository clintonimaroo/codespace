// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import Home from "./home-page";

export const metadata: Metadata = {
  title: { absolute: "Code Space | Gen Z Tech Community in Africa" },
  description: "Code Space is a nonprofit community backing Africa's young developers, designers and founders with hackathons, mentorship and events, from their first line of code.",
  alternates: { canonical: SITE_URL },
};

export default function Page() {
  return <Home />;
}
