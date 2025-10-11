"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload } from "lucide-react";
import toast from "react-hot-toast";
import { useState, useEffect, use } from "react";
import { apiService } from "@/lib/api";
import Image from "next/image";

interface UserEditPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function UserEditPage({ params }: UserEditPageProps) {
  const router = useRouter();
  const [isDragOver, setIsDragOver] = useState(false);
  const [userData, setUserData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    gender: "",
    bio: "",
    street_address: "",
    city: "",
    state: "",
    zip_code: "",
    country: "",
    profile_picture: null as File | null,
    existing_profile_picture: "" as string
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Unwrap the params Promise
  const resolvedParams = use(params);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    router.push("/login");
  };

  // Load user data on component mount
  useEffect(() => {
    const loadUserData = async () => {
      try {
        setLoading(true);
        setError(null);
        const user = await apiService.getUserById(resolvedParams.id);
        
        // Pre-fill form with existing user data
        setUserData({
          full_name: user.full_name || "",
          email: user.email || "",
          phone_number: user.phone_number || "",
          gender: user.gender || "",
          bio: user.bio || "",
          street_address: user.street_address || "",
          city: user.city || "",
          state: user.state || "",
          zip_code: user.zip_code || "",
          country: user.country || "",
          profile_picture: null,
          existing_profile_picture: user.profile_picture || ""
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load user data');
        toast.error("User not found");
        router.push("/dashboard/users");
        return;
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [resolvedParams.id, router]);

  const handleUpdateUser = async () => {
    if (!userData.full_name || !userData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      setUpdating(true);
      
      // Create FormData for multipart form submission
      const formData = new FormData();
      formData.append('full_name', userData.full_name);
      formData.append('email', userData.email);
      formData.append('phone_number', userData.phone_number);
      formData.append('gender', userData.gender);
      formData.append('street_address', userData.street_address);
      formData.append('city', userData.city);
      formData.append('state', userData.state);
      formData.append('zip_code', userData.zip_code);
      formData.append('country', userData.country);
      formData.append('bio', userData.bio);
      
      // Add profile picture if a new one is selected
      if (userData.profile_picture) {
        formData.append('profile_picture', userData.profile_picture);
      }

      await apiService.updateUser(resolvedParams.id, formData);
      toast.success(`User "${userData.full_name}" updated successfully!`);
      router.push(`/dashboard/users/${resolvedParams.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update user');
    } finally {
      setUpdating(false);
    }
  };

  const handleImageUpload = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      setUserData(prev => ({ ...prev, profile_picture: file }));
      toast.success("Image uploaded successfully!");
    } else {
      toast.error("Please upload a valid image file.");
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleImageUpload(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleImageUpload(files[0]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar onLogout={handleLogout} />
        <main className="md:ml-64 transition-all duration-300 ease-in-out">
          <Header title="Edit User" onLogout={handleLogout} />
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
          <Header title="Edit User" onLogout={handleLogout} />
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar onLogout={handleLogout} />
      
      <main className="md:ml-64 transition-all duration-300 ease-in-out">
        <Header title="Edit User" onLogout={handleLogout} />

        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Edit User
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Update the user information below.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => router.push(`/dashboard/users/${resolvedParams.id}`)}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to User
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/dashboard/users")}
                className="flex items-center gap-2"
              >
                Back to Users
              </Button>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>User Information</CardTitle>
                <CardDescription>
                  Update the user&apos;s personal and contact information.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="edit-name">Full Name *</Label>
                    <Input
                      id="edit-name"
                      placeholder="Enter full name"
                      value={userData.full_name}
                      onChange={(e) => setUserData(prev => ({ ...prev, full_name: e.target.value }))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="edit-email">Email *</Label>
                    <Input
                      id="edit-email"
                      type="email"
                      placeholder="Enter email address"
                      value={userData.email}
                      onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="edit-phone">Phone Number</Label>
                    <Input
                      id="edit-phone"
                      placeholder="Enter phone number"
                      value={userData.phone_number}
                      onChange={(e) => setUserData(prev => ({ ...prev, phone_number: e.target.value }))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="edit-gender">Gender</Label>
                    <Select value={userData.gender} onValueChange={(value) => setUserData(prev => ({ ...prev, gender: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <Label>Profile Image</Label>
                  <div
                    className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                      isDragOver
                        ? "border-primary bg-primary/5"
                        : "border-gray-300 dark:border-gray-600"
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    {userData.profile_picture ? (
                      <div className="space-y-2">
                        <Image
                          src={URL.createObjectURL(userData.profile_picture)}
                          alt="Preview"
                          width={80}
                          height={80}
                          className="w-20 h-20 rounded-full mx-auto object-cover"
                        />
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {userData.profile_picture.name}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setUserData(prev => ({ ...prev, profile_picture: null }))}
                        >
                          Remove Image
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {/* Current Profile Image or Initials */}
                        {userData.existing_profile_picture ? (
                          <Image
                            src={`http://localhost:8000${userData.existing_profile_picture}`}
                            alt="Current profile"
                            width={80}
                            height={80}
                            className="w-20 h-20 rounded-full mx-auto object-cover"
                          />
                        ) : (
                          <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-xl">
                            {userData.full_name ? userData.full_name.charAt(0).toUpperCase() : 'U'}
                          </div>
                        )}
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Current profile image
                        </p>
                        <div className="space-y-2">
                          <Upload className="h-6 w-6 mx-auto text-gray-400" />
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Drag and drop an image here, or{" "}
                            <label className="text-primary cursor-pointer hover:underline">
                              browse
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileInput}
                                className="hidden"
                              />
                            </label>
                          </p>
                          <p className="text-xs text-gray-500">
                            PNG, JPG, GIF up to 10MB
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Address Fields */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">Address Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="edit-street">Street Address</Label>
                      <Input
                        id="edit-street"
                        placeholder="Enter street address"
                        value={userData.street_address}
                        onChange={(e) => setUserData(prev => ({ ...prev, street_address: e.target.value }))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="edit-city">City</Label>
                      <Input
                        id="edit-city"
                        placeholder="Enter city"
                        value={userData.city}
                        onChange={(e) => setUserData(prev => ({ ...prev, city: e.target.value }))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="edit-state">State</Label>
                      <Input
                        id="edit-state"
                        placeholder="Enter state"
                        value={userData.state}
                        onChange={(e) => setUserData(prev => ({ ...prev, state: e.target.value }))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="edit-zip">Zip Code</Label>
                      <Input
                        id="edit-zip"
                        placeholder="Enter zip code"
                        value={userData.zip_code}
                        onChange={(e) => setUserData(prev => ({ ...prev, zip_code: e.target.value }))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="edit-country">Country</Label>
                      <Input
                        id="edit-country"
                        placeholder="Enter country"
                        value={userData.country}
                        onChange={(e) => setUserData(prev => ({ ...prev, country: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                {/* Status Field - Hidden as requested */}
                {/* 
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select value={userData.status} onValueChange={(value) => setUserData(prev => ({ ...prev, status: value as "Active" | "Inactive" }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                */}

                {/* Bio */}
                <div className="space-y-2">
                  <Label htmlFor="edit-bio">Bio</Label>
                  <Textarea
                    id="edit-bio"
                    placeholder="Tell us about this user..."
                    value={userData.bio}
                    onChange={(e) => setUserData(prev => ({ ...prev, bio: e.target.value }))}
                    rows={4}
                  />
                </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={() => router.push(`/dashboard/users/${resolvedParams.id}`)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleUpdateUser}
                    disabled={!userData.full_name || !userData.email || updating}
                  >
                    {updating ? "Updating..." : "Update User"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
