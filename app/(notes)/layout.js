import RootShell from "@/components/RootShell";

// Root layout for: blogs/index.html, blogs/jawadhu-hills.html, blogs/kullar-kugai.html, gallery/index.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyClassName="antialiased"
    >
      {children}
    </RootShell>
  );
}
