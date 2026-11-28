// Clinton Imaro was here on 28th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import BrandBook from "@/components/brand-book";
import JoinSection from "@/components/join-section";

export const metadata: Metadata = pageMeta("/brand-guidelines", "Brand Guidelines", "Code Space logos, colours and the rules for using the Code Space brand.");

const Brand = () => (
  <>
    <BrandBook />
    <JoinSection />
  </>
);

export default Brand;
