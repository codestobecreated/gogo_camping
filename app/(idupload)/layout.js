import RootShell from "@/components/RootShell";

// Root layout for: rental/id-upload.html
export default function Layout({ children }) {
  return (
    <RootShell
      bodyClassName="bg-[#F0EADD] min-h-screen text-gray-900"
    >
      {children}
    </RootShell>
  );
}
