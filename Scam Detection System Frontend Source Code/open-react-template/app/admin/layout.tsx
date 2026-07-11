// app/admin/layout.tsx
import React from 'react';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="text-2xl font-bold p-6 border-b border-gray-800">Admin Panel</div>
        <nav className="flex-1 p-4 space-y-2">
          <Link
            href="/admin/dashboard"
            className="block py-2 px-4 rounded hover:bg-gray-700 transition"
          >
            Dashboard
          </Link>

          <Link
            href="/admin/summary"
            className="block py-2 px-4 rounded hover:bg-gray-700 transition"
          >
            Summary
          </Link>
        </nav>

        
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
