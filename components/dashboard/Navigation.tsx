"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface NavigationProps {
  username: string;
  businessName: string;
}

export function Navigation({ username, businessName }: NavigationProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div>
          <h1 className="text-xl font-bold text-dark-slate">{businessName}</h1>
          <p className="text-sm text-slate-gray">@{username}</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/dashboard"
            className="text-slate-gray hover:text-dark-slate font-medium"
          >
            Dashboard
          </a>
          <a
            href="/dashboard/products"
            className="text-slate-gray hover:text-dark-slate font-medium"
          >
            Products
          </a>
          <a
            href="/dashboard/qr-card"
            className="text-slate-gray hover:text-dark-slate font-medium"
          >
            QR Card
          </a>
          <a
            href="/dashboard/analytics"
            className="text-slate-gray hover:text-dark-slate font-medium"
          >
            Analytics
          </a>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="text-error-red hover:text-red-700 font-medium disabled:opacity-50"
          >
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </nav>
  );
}
