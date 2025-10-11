"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { DeleteConfirmationModal } from "@/components/delete-confirmation-modal";
import { useRouter } from "next/navigation";
import { ArrowLeft, Edit, Mail, Phone, User as UserIcon, Calendar, Activity } from "lucide-react";
import toast from "react-hot-toast";
import { useEffect, useState, use } from "react";
import { apiService, User as UserType } from "@/lib/api";

interface UserDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function UserDetailPage({ params }: UserDetailPageProps) {
  const router = useRouter();
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Status change confirmation modal state
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [statusChanging, setStatusChanging] = useState(false);
  const [statusAction, setStatusAction] = useState<'activate' | 'deactivate'>('deactivate');

  // Unwrap the params Promise
  const resolvedParams = use(params);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const handleActivateUser = () => {
    setStatusAction('activate');
    setStatusModalOpen(true);
  };

  const handleDeactivateUser = () => {
    setStatusAction('deactivate');
    setStatusModalOpen(true);
  };

  const confirmStatusChange = async () => {
    if (user) {
      try {
        setStatusChanging(true);
        
        if (statusAction === 'activate') {
          await apiService.activateUser(user.id);
          toast.success(`User "${user.full_name}" has been activated`);
        } else {
          await apiService.deactivateUser(user.id);
          toast.success(`User "${user.full_name}" has been deactivated`);
        }
        
        // Refresh user data to show updated status
        const updatedUser = await apiService.getUserById(user.id);
        setUser(updatedUser);
        setStatusModalOpen(false);
      } catch (error) {
        const action = statusAction === 'activate' ? 'activate' : 'deactivate';
        toast.error(error instanceof Error ? error.message : `Failed to ${action} user`);
      } finally {
        setStatusChanging(false);
      }
    }
  };

  const cancelStatusChange = () => {
    setStatusModalOpen(false);
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        const userData = await apiService.getUserById(resolvedParams.id);
        setUser(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch user');
        toast.error("User not found");
        router.push("/dashboard/users");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar onLogout={handleLogout} />
        <main className="md:ml-64 transition-all duration-300 ease-in-out">
          <Header title="User Detail" onLogout={handleLogout} />
          <div className="p-6">
            <div className="text-center py-8">
              <p className="text-red-600 dark:text-red-400">{error}</p>
              <Button 
                variant="outline" 
                onClick={() => router.push("/dashboard/users")} 
                className="mt-4"
              >
                Back to Users
              </Button>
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
                {user.full_name}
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
                    <p className="text-lg font-medium">{user.full_name}</p>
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
                    <p className="text-lg">{user.phone_number || "N/A"}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      Gender
                    </div>
                    <p className="text-lg">{user.gender || "N/A"}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 ">
                      <Activity className="h-4 w-4" />
                      Status
                    </div>
                    <Badge variant={user.status === "active" ? "default" : "secondary"}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="h-4 w-4" />
                      Join Date
                    </div>
                    <p className="text-lg">{new Date(user.created_at).toLocaleDateString()}</p>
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
                      Bio
                    </div>
                    <p className="text-sm">{user.bio || "No bio available"}</p>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                      Added By
                    </div>
                    <p className="text-sm">User ID: {user.added_by}</p>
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
                    <span className="text-sm text-gray-500 dark:text-gray-400">City</span>
                    <span className="font-medium">{user.city || "N/A"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">State</span>
                    <span className="font-medium">{user.state || "N/A"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Country</span>
                    <span className="font-medium">{user.country || "N/A"}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
                <CardDescription className="mt-2 mb-2">
                  Manage this user&apos;s account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  {user?.status === 'active' ? (
                    <Button 
                      variant="destructive" 
                      className="flex items-center gap-2"
                      onClick={handleDeactivateUser}
                    >
                      Deactivate User
                    </Button>
                  ) : (
                    <Button 
                      variant="default" 
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
                      onClick={handleActivateUser}
                    >
                      Activate User
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <DeleteConfirmationModal
        isOpen={statusModalOpen}
        onClose={cancelStatusChange}
        onConfirm={confirmStatusChange}
        title={statusAction === 'activate' ? 'Activate User' : 'Deactivate User'}
        description={
          statusAction === 'activate' 
            ? 'Are you sure you want to activate this user? They will be able to access the system again.'
            : 'Are you sure you want to deactivate this user? They will no longer be able to access the system.'
        }
        loading={statusChanging}
      />
    </div>
  );
}
