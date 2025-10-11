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
import { useState } from "react";
import { apiService } from "@/lib/api";
import Image from "next/image";

export default function AddUserPage() {
  const router = useRouter();
  const [isDragOver, setIsDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newUser, setNewUser] = useState({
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
    profile_picture: null as File | null
  });

  const handleLogout = () => {
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const handleAddUser = async () => {
    if (!newUser.full_name || !newUser.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      
      // Create FormData for multipart form submission
      const formData = new FormData();
      formData.append('full_name', newUser.full_name);
      formData.append('email', newUser.email);
      formData.append('phone_number', newUser.phone_number);
      formData.append('gender', newUser.gender);
      formData.append('street_address', newUser.street_address);
      formData.append('city', newUser.city);
      formData.append('state', newUser.state);
      formData.append('zip_code', newUser.zip_code);
      formData.append('country', newUser.country);
      formData.append('bio', newUser.bio);
      
      // Add profile picture if available
      if (newUser.profile_picture) {
        formData.append('profile_picture', newUser.profile_picture);
      }

      await apiService.createUser(formData);
      toast.success(`User "${newUser.full_name}" added successfully!`);
      router.push("/dashboard/users");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add user');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      setNewUser(prev => ({ ...prev, profile_picture: file }));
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar onLogout={handleLogout} />
      
      <main className="md:ml-64 transition-all duration-300 ease-in-out">
        <Header title="Add New User" onLogout={handleLogout} />

        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Add New User
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Fill in the details to create a new user account.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/users")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Users
            </Button>
          </div>

          <div className="max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>User Information</CardTitle>
                <CardDescription>
                  Enter the user&apos;s personal and contact information.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="new-name">Full Name *</Label>
                    <Input
                      id="new-name"
                      placeholder="Enter full name"
                      value={newUser.full_name}
                      onChange={(e) => setNewUser(prev => ({ ...prev, full_name: e.target.value }))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="new-email">Email *</Label>
                    <Input
                      id="new-email"
                      type="email"
                      placeholder="Enter email address"
                      value={newUser.email}
                      onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="new-phone">Phone Number</Label>
                    <Input
                      id="new-phone"
                      placeholder="Enter phone number"
                      value={newUser.phone_number}
                      onChange={(e) => setNewUser(prev => ({ ...prev, phone_number: e.target.value }))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="new-gender">Gender</Label>
                    <Select value={newUser.gender} onValueChange={(value) => setNewUser(prev => ({ ...prev, gender: value }))}>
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
                    {newUser.profile_picture ? (
                      <div className="space-y-2">
                        <Image
                          src={URL.createObjectURL(newUser.profile_picture)}
                          alt="Preview"
                          width={80}
                          height={80}
                          className="w-20 h-20 rounded-full mx-auto object-cover"
                        />
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {newUser.profile_picture.name}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setNewUser(prev => ({ ...prev, profile_picture: null }))}
                        >
                          Remove Image
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Upload className="h-8 w-8 mx-auto text-gray-400" />
                        <div>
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
                      <Label htmlFor="new-street">Street Address</Label>
                      <Input
                        id="new-street"
                        placeholder="Enter street address"
                        value={newUser.street_address}
                        onChange={(e) => setNewUser(prev => ({ ...prev, street_address: e.target.value }))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="new-city">City</Label>
                      <Input
                        id="new-city"
                        placeholder="Enter city"
                        value={newUser.city}
                        onChange={(e) => setNewUser(prev => ({ ...prev, city: e.target.value }))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="new-state">State</Label>
                      <Input
                        id="new-state"
                        placeholder="Enter state"
                        value={newUser.state}
                        onChange={(e) => setNewUser(prev => ({ ...prev, state: e.target.value }))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="new-zip">Zip Code</Label>
                      <Input
                        id="new-zip"
                        placeholder="Enter zip code"
                        value={newUser.zip_code}
                        onChange={(e) => setNewUser(prev => ({ ...prev, zip_code: e.target.value }))}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="new-country">Country</Label>
                      <Input
                        id="new-country"
                        placeholder="Enter country"
                        value={newUser.country}
                        onChange={(e) => setNewUser(prev => ({ ...prev, country: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <div className="space-y-2">
                  <Label htmlFor="new-bio">Bio</Label>
                  <Textarea
                    id="new-bio"
                    placeholder="Tell us about this user..."
                    value={newUser.bio}
                    onChange={(e) => setNewUser(prev => ({ ...prev, bio: e.target.value }))}
                    rows={4}
                  />
                </div>


                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={() => router.push("/dashboard/users")}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddUser}
                    disabled={!newUser.full_name || !newUser.email || loading}
                  >
                    {loading ? "Adding User..." : "Add User"}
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
