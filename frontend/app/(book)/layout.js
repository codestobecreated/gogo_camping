import RootShell from "@/components/RootShell";

// Root layout for: book/index.html, events/index.html, events/event.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyClassName="bg-[#F0EADD] text-[#1d211c] min-h-screen flex flex-col"
    >
      {children}
    </RootShell>
  );
}
