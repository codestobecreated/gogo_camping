import RootShell from "@/components/RootShell";

// Root layout for: gopal/index.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyStyle={{ fontFamily: "sans-serif", padding: "24px" }}
    >
      {children}
    </RootShell>
  );
}
