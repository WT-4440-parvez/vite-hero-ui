import { useState } from "react";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} />

      {/* Main Content Area */}
      <div className={`flex-1 overflow-y-auto`}>
        <Header onToggle={() => setCollapsed(!collapsed)} />

        <main>{children}</main>
      </div>
    </div>
  );
}
