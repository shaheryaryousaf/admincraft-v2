"use client";

import { UserProfile } from "./user-profile";

interface HeaderProps {
  title: string;
  onLogout: () => void;
}

// ============================
// Header Component
// Main application header with title and user profile dropdown
// ============================
export function Header({ title, onLogout }: HeaderProps) {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
              {title === "Admin Dashboard" ? "AdminCraft Dashboard" : title}
            </h1>
          </div>
          <UserProfile onLogout={onLogout} />
        </div>
      </div>
    </header>
  );
}

// ============================
// Page Header Component
// Reusable page header with title and optional description
// ============================
export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        {title}
      </h2>
      {description && (
        <p className="text-gray-600 dark:text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}
