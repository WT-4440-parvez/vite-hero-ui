import React from "react";

export default function PageContainer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-6 py-6 ${className}`}>{children}</div>
  );
}
