import RootShell from "@/components/RootShell";

// Root layout for: rental/id-upload.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyClassName="bg-[#f4f5f8] min-h-screen text-gray-900"
    >
      {children}
    </RootShell>
  );
}
