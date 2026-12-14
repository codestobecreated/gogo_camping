import RootShell from "@/components/RootShell";

// Root layout for: rental/cms/calendar.html, rental/cms/events.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyClassName="bg-[#F0EADD] text-gray-800 antialiased min-h-screen"
    >
      {children}
    </RootShell>
  );
}
