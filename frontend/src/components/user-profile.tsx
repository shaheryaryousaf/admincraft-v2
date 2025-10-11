"use client";

import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, Key, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth";
import toast from "react-hot-toast";

interface UserProfileProps {
  onLogout: () => void;
}

// ============================
// User Profile Component
// User profile dropdown with avatar, navigation options, and logout
// ============================
export function UserProfile({ onLogout }: UserProfileProps) {
  const router = useRouter();
  const { user } = useAuth();

  // Use real user data from auth context, fallback to default if not available
  const userData = user || {
    name: "User",
    email: "user@example.com",
  };

  // ============================
  // Handle Profile Click
  // Navigate to user profile page with success notification
  // ============================
  const handleProfileClick = () => {
    router.push("/dashboard/profile");
    toast.success("Redirecting to profile...");
  };

  // ============================
  // Handle Change Password Click
  // Navigate to password change page with success notification
  // ============================
  const handleChangePasswordClick = () => {
    router.push("/dashboard/change-password");
    toast.success("Redirecting to change password...");
  };

  // ============================
  // Handle Logout Click
  // Process user logout with success notification
  // ============================
  const handleLogoutClick = () => {
    toast.success("Logged out successfully");
    onLogout();
  };

  // ============================
  // Get User Initials
  // Extract and format user initials from full name for avatar display
  // ============================
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <Avatar className="h-8 w-8">
            <AvatarImage src="" alt={userData.name} />
            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
              {getInitials(userData.name)}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block text-left">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {userData.name}
            </p>
          </div>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userData.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {userData.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleProfileClick}>
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleChangePasswordClick}>
          <Key className="mr-2 h-4 w-4" />
          <span>Change Password</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogoutClick}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
