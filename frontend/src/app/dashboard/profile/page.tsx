"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { useRouter } from "next/navigation";
import {  Calendar, MapPin, Settings, User, Phone, Globe } from "lucide-react";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { apiService, Profile } from "@/lib/api";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    router.push("/login");
  };

  // Fetch profile data on component mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        const profileData = await apiService.getProfile();
        setProfile(profileData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile');
        toast.error("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getLocationString = () => {
    if (!profile) return '';
    const parts = [profile.city, profile.state, profile.country].filter(Boolean);
    return parts.join(', ') || 'Not specified';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar onLogout={handleLogout} />
        <main className="md:ml-64 transition-all duration-300 ease-in-out">
          <Header title="Profile" onLogout={handleLogout} />
          <div className="p-6">
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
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
          <Header title="Profile" onLogout={handleLogout} />
          <div className="p-6">
            <div className="text-center">
              <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar onLogout={handleLogout} />
        <main className="md:ml-64 transition-all duration-300 ease-in-out">
          <Header title="Profile" onLogout={handleLogout} />
          <div className="p-6">
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400">No profile data available</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar onLogout={handleLogout} />
      
      <main className="md:ml-64 transition-all duration-300 ease-in-out">
        <Header title="Profile" onLogout={handleLogout} />

        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                User Profile
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                View and manage your profile information.
              </p>
            </div>
            <Button
              onClick={() => router.push("/dashboard/settings")}
              className="flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              Update Profile
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Overview */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-2xl">
                    {profile.full_name ? profile.full_name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <CardTitle className="text-xl">{profile.full_name}</CardTitle>
                  <CardDescription className="mb-2 mt-2">{profile.email}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600 dark:text-gray-400">
                      Joined {formatDate(profile.created_at)}
                    </span>
                  </div>
                  {profile.phone_number && (
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-400">
                        {profile.phone_number}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600 dark:text-gray-400">
                      {getLocationString()}
                    </span>
                  </div>
                  {profile.gender && (
                    <div className="flex items-center gap-3 text-sm">
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-400 capitalize">
                        {profile.gender}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Profile Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Full Name
                      </label>
                      <p className="text-gray-900 dark:text-white">{profile.full_name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email
                      </label>
                      <p className="text-gray-900 dark:text-white">{profile.email}</p>
                    </div>
                    {profile.phone_number && (
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Phone Number
                        </label>
                        <p className="text-gray-900 dark:text-white">{profile.phone_number}</p>
                      </div>
                    )}
                    {profile.gender && (
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Gender
                        </label>
                        <p className="text-gray-900 dark:text-white capitalize">{profile.gender}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Address Information */}
              {(profile.street_address || profile.city || profile.state || profile.zip_code || profile.country) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Address Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {profile.street_address && (
                        <div className="md:col-span-2">
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Street Address
                          </label>
                          <p className="text-gray-900 dark:text-white">{profile.street_address}</p>
                        </div>
                      )}
                      {profile.city && (
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            City
                          </label>
                          <p className="text-gray-900 dark:text-white">{profile.city}</p>
                        </div>
                      )}
                      {profile.state && (
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            State
                          </label>
                          <p className="text-gray-900 dark:text-white">{profile.state}</p>
                        </div>
                      )}
                      {profile.zip_code && (
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Zip Code
                          </label>
                          <p className="text-gray-900 dark:text-white">{profile.zip_code}</p>
                        </div>
                      )}
                      {profile.country && (
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Country
                          </label>
                          <p className="text-gray-900 dark:text-white">{profile.country}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Bio */}
              {profile.bio && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      About
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {profile.bio}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
