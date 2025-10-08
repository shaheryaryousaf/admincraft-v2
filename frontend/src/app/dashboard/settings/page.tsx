"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sidebar } from "@/components/sidebar";
import { Header, PageHeader } from "@/components/header";
import { useRouter } from "next/navigation";
import { Settings, User, Mail, MapPin, Calendar, Save } from "lucide-react";
import toast from "react-hot-toast";
import { useState } from "react";

export default function SettingsPage() {
  const router = useRouter();

  // Mock user data - same as profile page
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    joinDate: "January 15, 2024",
    location: "San Francisco, CA",
    avatar: "",
    bio: "Software engineer with 5+ years of experience in web development. Passionate about creating user-friendly applications and solving complex problems with elegant solutions.",
  };

  // Form state
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    location: user.location,
    bio: user.bio,
  });

  const handleLogout = () => {
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const handleSaveProfile = () => {
    // Simulate saving profile
    toast.success("Profile updated successfully!");
    console.log("Updated profile:", profileData);
  };

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar onLogout={handleLogout} />
      
      <main className="md:ml-64 transition-all duration-300 ease-in-out">
        <Header title="Settings" onLogout={handleLogout} />

        <div className="p-6">
          <PageHeader 
            title="System Settings" 
            description="Configure your application settings and preferences."
          />


          {/* Profile Update Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Update Profile
              </CardTitle>
              <CardDescription>
                Update your personal information and profile details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="profile-name">Full Name</Label>
                    <Input
                      id="profile-name"
                      value={profileData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="profile-email">Email Address</Label>
                    </div>
                    <Input
                      id="profile-email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="Enter your email address"
                    />
                    <p className="text-xs text-muted-foreground">Email address cannot be changed</p>
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <Label htmlFor="profile-location">Location</Label>
                  </div>
                  <Input
                    id="profile-location"
                    value={profileData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    placeholder="Enter your location"
                  />
                </div>

                {/* Bio */}
                <div className="space-y-2">
                  <Label htmlFor="profile-bio">Bio</Label>
                  <Textarea
                    id="profile-bio"
                    value={profileData.bio}
                    onChange={(e) => handleInputChange("bio", e.target.value)}
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">Brief description of yourself and your experience</p>
                </div>

                {/* Account Information (Read-only) */}
                <div className="space-y-4 pt-4 border-t">
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Account Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Join Date</Label>
                        <p className="text-sm">{user.joinDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">User ID</Label>
                        <p className="text-sm">#12345</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setProfileData({
                        name: user.name,
                        email: user.email,
                        location: user.location,
                        bio: user.bio,
                      });
                      toast.success("Changes reset to original values");
                    }}
                  >
                    Reset
                  </Button>
                  <Button
                    type="button"
                    onClick={handleSaveProfile}
                    className="flex items-center gap-2"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
