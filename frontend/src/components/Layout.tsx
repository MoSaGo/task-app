import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen bg-gray-200 text-gray-900">
      <div className="max-w-2xl mx-auto p-6">
        {children}
      </div>
    </div>
  );
}