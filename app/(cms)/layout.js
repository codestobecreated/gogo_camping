import RootShell from "@/components/RootShell";

// Root layout for: rental/cms/index.html, rental/cms.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyClassName="bg-[#F0EADD] text-gray-800 antialiased min-h-screen flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-900"
    >
      {children}
    </RootShell>
  );
}
