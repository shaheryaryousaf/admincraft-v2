"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sidebar } from "@/components/sidebar";
import { Header, PageHeader } from "@/components/header";
import { useRouter } from "next/navigation";
import { Settings, User, Mail, MapPin, Calendar, Save } from "lucide-react";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { apiService, Profile, ProfileUpdate } from "@/lib/api";

export default function SettingsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [profileData, setProfileData] = useState<ProfileUpdate>({
    full_name: "",
    gender: "",
    phone_number: "",
    street_address: "",
    city: "",
    state: "",
    zip_code: "",
    country: "",
    bio: "",
  });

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
        
        // Pre-fill form with existing profile data
        setProfileData({
          full_name: profileData.full_name || "",
          gender: profileData.gender || "",
          phone_number: profileData.phone_number || "",
          street_address: profileData.street_address || "",
          city: profileData.city || "",
          state: profileData.state || "",
          zip_code: profileData.zip_code || "",
          country: profileData.country || "",
          bio: profileData.bio || "",
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile');
        toast.error("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSaveProfile = async () => {
    if (!profileData.full_name?.trim()) {
      toast.error("Full name is required");
      return;
    }

    try {
      setSaving(true);
      const updatedProfile = await apiService.updateProfile(profileData);
      setProfile(updatedProfile);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field: keyof ProfileUpdate, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar onLogout={handleLogout} />
        <main className="md:ml-64 transition-all duration-300 ease-in-out">
          <Header title="Settings" onLogout={handleLogout} />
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
          <Header title="Settings" onLogout={handleLogout} />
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
              <CardDescription className="mb-2 mt-2">
                Update your personal information and profile details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="profile-name">Full Name *</Label>
                    <Input
                      id="profile-name"
                      value={profileData.full_name || ""}
                      onChange={(e) => handleInputChange("full_name", e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="profile-gender">Gender</Label>
                    <Select
                      value={profileData.gender || ""}
                      onValueChange={(value) => handleInputChange("gender", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="profile-email">Email Address</Label>
                    </div>
                    <Input
                      id="profile-email"
                      type="email"
                      value={profile?.email || ""}
                      disabled
                      placeholder="Email address"
                    />
                    <p className="text-xs text-muted-foreground">Email address cannot be changed</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="profile-phone">Phone Number</Label>
                    <Input
                      id="profile-phone"
                      value={profileData.phone_number || ""}
                      onChange={(e) => handleInputChange("phone_number", e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                {/* Address Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Address Information
                  </h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="profile-street">Street Address</Label>
                    <Input
                      id="profile-street"
                      value={profileData.street_address || ""}
                      onChange={(e) => handleInputChange("street_address", e.target.value)}
                      placeholder="Enter your street address"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="profile-city">City</Label>
                      <Input
                        id="profile-city"
                        value={profileData.city || ""}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                        placeholder="Enter city"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="profile-state">State</Label>
                      <Input
                        id="profile-state"
                        value={profileData.state || ""}
                        onChange={(e) => handleInputChange("state", e.target.value)}
                        placeholder="Enter state"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="profile-zip">Zip Code</Label>
                      <Input
                        id="profile-zip"
                        value={profileData.zip_code || ""}
                        onChange={(e) => handleInputChange("zip_code", e.target.value)}
                        placeholder="Enter zip code"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="profile-country">Country</Label>
                    <Input
                      id="profile-country"
                      value={profileData.country || ""}
                      onChange={(e) => handleInputChange("country", e.target.value)}
                      placeholder="Enter country"
                    />
                  </div>
                </div>

                {/* Bio */}
                <div className="space-y-2">
                  <Label htmlFor="profile-bio">Bio</Label>
                  <Textarea
                    id="profile-bio"
                    value={profileData.bio || ""}
                    onChange={(e) => handleInputChange("bio", e.target.value)}
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">Brief description of yourself and your experience (max 1000 characters)</p>
                </div>

                {/* Account Information (Read-only) */}
                {profile && (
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
                          <p className="text-sm">{new Date(profile.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Last Updated</Label>
                          <p className="text-sm">{new Date(profile.updated_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      if (profile) {
                        setProfileData({
                          full_name: profile.full_name || "",
                          gender: profile.gender || "",
                          phone_number: profile.phone_number || "",
                          street_address: profile.street_address || "",
                          city: profile.city || "",
                          state: profile.state || "",
                          zip_code: profile.zip_code || "",
                          country: profile.country || "",
                          bio: profile.bio || "",
                        });
                        toast.success("Changes reset to original values");
                      }
                    }}
                  >
                    Reset
                  </Button>
                  <Button
                    type="button"
                    onClick={handleSaveProfile}
                    disabled={saving}
                    className="flex items-center gap-2"
                  >
                    <Save className="h-4 w-4" />
                    {saving ? "Saving..." : "Save Changes"}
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
