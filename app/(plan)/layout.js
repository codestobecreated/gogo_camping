import { DM_Sans, Fraunces } from "next/font/google";
import RootShell from "@/components/RootShell";
import "@/styles/pages/plan-your-visit.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

// Root layout for the Plan your visit page (built from the Figma design).
export default function Layout({ children }) {
  return (
    <RootShell
      htmlClassName={`${fraunces.variable} ${dmSans.variable} scroll-smooth`}
      bodyClassName="bg-plan-cream font-sans text-plan-ink antialiased"
    >
      {children}
    </RootShell>
  );
}
