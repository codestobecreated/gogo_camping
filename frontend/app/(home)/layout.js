import RootShell from "@/components/RootShell";

// Root layout for: index.html
export default function Layout({ children }) {
  return (
    <RootShell
      htmlClassName="scroll-smooth"
      bodyClassName="paper-texture text-gogo-charcoal antialiased"
    >
      {children}
    </RootShell>
  );
}
