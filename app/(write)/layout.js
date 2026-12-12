import RootShell from "@/components/RootShell";

// Root layout for: blogs/write.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyClassName="antialiased min-h-screen"
    >
      {children}
    </RootShell>
  );
}
