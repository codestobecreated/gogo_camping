import RootShell from "@/components/RootShell";

// Root layout for: rental/index.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyClassName="bg-[#f8fafc] text-gray-800 antialiased min-h-screen flex flex-col justify-between selection:bg-brand-100 selection:text-brand-800"
    >
      {children}
    </RootShell>
  );
}
