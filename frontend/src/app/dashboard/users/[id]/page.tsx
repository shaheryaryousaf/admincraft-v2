"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { DeleteConfirmationModal } from "@/components/delete-confirmation-modal";
import { useRouter } from "next/navigation";
import { ArrowLeft, Edit, Mail, Phone, User as UserIcon, Calendar, Activity } from "lucide-react";
import { getUserById, User as UserType } from "@/data/dummy-data";
import toast from "react-hot-toast";
import { useEffect, useState, use } from "react";

interface UserDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function UserDetailPage({ params }: UserDetailPageProps) {
  const router = useRouter();
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  // Delete confirmation modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  // Unwrap the params Promise
  const resolvedParams = use(params);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const handleDeleteUser = () => {
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (user) {
      toast.success(`User "${user.name}" has been deleted`);
      router.push("/dashboard/users");
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
  };

  useEffect(() => {
    // Simulate API call
    const userId = parseInt(resolvedParams.id);
    const userData = getUserById(userId);
    
    if (userData) {
      setUser(userData);
    } else {
      toast.error("User not found");
      router.push("/dashboard/users");
    }
    
    setLoading(false);
  }, [resolvedParams.id, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar onLogout={handleLogout} />
        <main className="md:ml-64 transition-all duration-300 ease-in-out">
          <Header title="User Detail" onLogout={handleLogout} />
          <div className="p-6">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 mb-4"></div>
              <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar onLogout={handleLogout} />
      
      <main className="md:ml-64 transition-all duration-300 ease-in-out">
        <Header title="User Detail" onLogout={handleLogout} />

        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {user.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Complete user profile and information
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => router.push("/dashboard/users")}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Users
              </Button>
              <Button 
                className="flex items-center gap-2"
                onClick={() => router.push(`/dashboard/users/${resolvedParams.id}/edit`)}
              >
                <Edit className="h-4 w-4" />
                Edit User
              </Button>
            </div>
          </div>

          <div className="max-w-6xl mx-auto space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserIcon className="h-5 w-5" />
                  Basic Information
                </CardTitle>
                <CardDescription>
                  Personal details and contact information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <UserIcon className="h-4 w-4" />
                      Full Name
                    </div>
                    <p className="text-lg font-medium">{user.name}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Mail className="h-4 w-4" />
                      Email Address
                    </div>
                    <p className="text-lg">{user.email}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Phone className="h-4 w-4" />
                      Phone Number
                    </div>
                    <p className="text-lg">{user.phone}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      Gender
                    </div>
                    <p className="text-lg">{user.gender}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 ">
                      <Activity className="h-4 w-4" />
                      Status
                    </div>
                    <Badge variant={user.status === "Active" ? "default" : "secondary"}>
                      {user.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="h-4 w-4" />
                      Join Date
                    </div>
                    <p className="text-lg">{user.joinDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Profile Details */}
              <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserIcon className="h-5 w-5" />
                  Profile Details
                </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                      Role
                    </div>
                    <Badge variant="outline">{user.role}</Badge>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                      Last Login
                    </div>
                    <p className="text-sm">{user.lastLogin}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Activity Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Activity Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Profile Views</span>
                    <span className="font-medium">247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Login Count</span>
                    <span className="font-medium">{Math.floor(Math.random() * 100) + 50}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Last Activity</span>
                    <span className="font-medium">{user.lastLogin}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
                <CardDescription>
                  Manage this user&apos;s account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Button 
                    variant="outline" 
                    className="flex items-center gap-2"
                    onClick={() => router.push(`/dashboard/users/${resolvedParams.id}/edit`)}
                  >
                    <Edit className="h-4 w-4" />
                    Edit Profile
                  </Button>
                  <Button 
                    variant="destructive" 
                    className="flex items-center gap-2"
                    onClick={handleDeleteUser}
                  >
                    Delete User
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        title="Delete User"
        description="Are you sure you want to delete this user? This action cannot be undone."
      />
    </div>
  );
}
