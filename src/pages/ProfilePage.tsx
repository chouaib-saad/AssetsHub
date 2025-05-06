import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { toast } from 'sonner';
import { useTheme } from '@/components/theme-provider';
import userImage from '@/assets/user.png';

const ProfilePage = () => {
  const { currentUser, username } = useAuth();
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    bio: '',
    location: '',
    website: '',
    skills: [] as string[],
    avatar: '',
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(firestore, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setProfile({
              name: userData.name || currentUser.displayName || '',
              email: currentUser.email || '',
              bio: userData.bio || '',
              location: userData.location || '',
              website: userData.website || '',
              skills: userData.skills || [],
              avatar: userData.avatar || currentUser.photoURL || '/src/assets/user.png',
            });
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
          toast.error('Failed to load profile data');
        }
      }
    };

    fetchUserProfile();
  }, [currentUser]);

  useEffect(() => {
    if (username && !profile.name) {
      setProfile((prevProfile) => ({ ...prevProfile, name: username }));
    }
  }, [username, profile.name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    try {
      const userRef = doc(firestore, 'users', currentUser.uid);
      await updateDoc(userRef, {
        name: profile.name,
        bio: profile.bio,
        location: profile.location,
        website: profile.website,
        skills: profile.skills,
        updatedAt: new Date().toISOString(),
      });
      
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Please log in to view your profile</h1>
        <Button onClick={() => window.location.href = '/login'}>Go to Login</Button>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: theme === 'dark' ? '#000000' : '#ffffff',
        color: theme === 'dark' ? '#ffffff' : '#1e293b',
      }}
    >
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">Profile</h1>
            <Button
              variant={isEditing ? "secondary" : "default"}
              onClick={() => setIsEditing(!isEditing)}
              style={{
                backgroundColor: theme === 'dark' ? '#374151' : '#FFFFFF',
                color: theme === 'dark' ? '#FFFFFF' : '#1F2937',
                border: theme === 'dark' ? '1px solid #4B5563' : '1px solid #D1D5DB',
              }}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div
                className="card p-6"
                style={{
                  backgroundColor: theme === 'dark' ? '#1e293b' : '#f9fafb',
                  color: theme === 'dark' ? '#ffffff' : '#1e293b',
                  border: theme === 'dark' ? 'none' : '1px solid #d1d5db',
                }}
              >
                <div className="flex flex-col items-center">
                  <img
                    src={profile.avatar || '/src/assets/user.png'}
                    alt="Profile"
                    className="w-32 h-32 rounded-full mb-4"
                    style={{
                      filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'brightness(0.8)',
                    }}
                    onError={(e) => {
                      e.currentTarget.src = '/src/assets/user.png';
                    }}
                  />
                  {isEditing && (
                    <Button variant="outline" className="w-full mb-4">
                      Change Avatar
                    </Button>
                  )}
                  <h2 className="text-2xl font-semibold">{profile.name}</h2>
                  <p>{profile.location}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div
                  className="card p-6"
                  style={{
                    backgroundColor: theme === 'dark' ? '#1e293b' : '#f9fafb',
                    color: theme === 'dark' ? '#ffffff' : '#1e293b',
                    border: theme === 'dark' ? 'none' : '1px solid #d1d5db',
                  }}
                >
                  <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        disabled
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={profile.location}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={profile.website}
                        onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        disabled={!isEditing}
                        rows={4}
                      />
                    </div>
                  </div>
                </div>

                <div
                  className="card p-6"
                  style={{
                    backgroundColor: theme === 'dark' ? '#1e293b' : '#f9fafb',
                    color: theme === 'dark' ? '#ffffff' : '#1e293b',
                    border: theme === 'dark' ? 'none' : '1px solid #d1d5db',
                  }}
                >
                  <h3 className="text-xl font-semibold mb-4">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {isEditing && (
                  <div className="flex justify-end">
                    <Button type="submit">Save Changes</Button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
