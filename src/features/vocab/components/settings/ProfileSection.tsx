import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { User, Pencil, X, Check } from 'lucide-react-native';
import { Card, CardHeader, CardContent, Text, Input, Button } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';
import type { TUserProfile } from '@/types/settings';

export const ProfileSection: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<TUserProfile>({
    id: '',
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    avatar: '',
    role: '',
    isActive: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setFormData({
        id: user.id,
        email: user.email,
        phone: user.phone || '',
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar,
        role: user.role,
        isActive: true,
      });
      setIsLoading(false);
    }
  }, [user]);

  const handleInputChange = (field: keyof TUserProfile, value: string) => {
    if (isEditing) {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelClick = () => {
    if (user) {
      setFormData({
        id: user.id,
        email: user.email,
        phone: user.phone || '',
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar,
        role: user.role,
        isActive: true,
      });
    }
    setIsEditing(false);
  };

  const handleApplyClick = async () => {
    try {
      // TODO: Implement profile update API call
      Alert.alert('Success', 'Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile. Please try again.');
      console.error('Error updating profile:', error);
    }
  };

  if (isLoading) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Profile</Text>
          <Text className="text-sm text-gray-600">Set your account details</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center">
            <ActivityIndicator size="large" color="#9333EA" />
          </View>
        </CardContent>
      </Card>
    );
  }

  if (!user) {
    return (
      <Card className="mb-4 bg-white shadow-sm">
        <CardHeader className="pb-4 border-b border-gray-200">
          <Text variant="h3" className="mb-1">Profile</Text>
          <Text className="text-sm text-gray-600">Set your account details</Text>
        </CardHeader>
        <CardContent className="p-6">
          <View className="items-center justify-center">
            <Text className="text-red-600 text-center">Failed to load profile data</Text>
          </View>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mb-4 bg-white shadow-sm">
      <CardHeader className="pb-4 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <View>
            <Text variant="h3" className="mb-1">Profile</Text>
            <Text className="text-sm text-gray-600">Set your account details</Text>
          </View>
          {!isEditing && (
            <TouchableOpacity
              onPress={handleEditClick}
              className="flex-row items-center gap-2 px-3 py-2 rounded-lg border border-gray-300"
            >
              <Pencil size={16} color="#6B7280" />
              <Text className="text-sm text-gray-700">Edit</Text>
            </TouchableOpacity>
          )}
        </View>
      </CardHeader>
      <CardContent className="p-4">
        <View className="space-y-4">
          <View className="flex-row items-center justify-center mb-4">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-gray-200">
              {formData.avatar ? (
                <Text className="text-2xl">Avatar</Text>
              ) : (
                <User size={32} color="#6B7280" />
              )}
            </View>
          </View>

          <View className="space-y-4">
            <Input
              label="Email"
              value={formData.email}
              onChangeText={(text) => handleInputChange('email', text)}
              placeholder="Enter your email"
              editable={false}
              className="bg-gray-50"
            />

            <View className="flex-row gap-3">
              <View className="flex-1">
                <Input
                  label="First Name"
                  value={formData.firstName}
                  onChangeText={(text) => handleInputChange('firstName', text)}
                  placeholder="Enter your first name"
                  editable={isEditing}
                />
              </View>
              <View className="flex-1">
                <Input
                  label="Last Name"
                  value={formData.lastName}
                  onChangeText={(text) => handleInputChange('lastName', text)}
                  placeholder="Enter your last name"
                  editable={isEditing}
                />
              </View>
            </View>

            <Input
              label="Phone"
              value={formData.phone}
              onChangeText={(text) => handleInputChange('phone', text)}
              placeholder="Enter your phone number"
              editable={isEditing}
              keyboardType="phone-pad"
            />

            <Input
              label="Role"
              value={formData.role}
              onChangeText={(text) => handleInputChange('role', text)}
              placeholder="Enter your role"
              editable={false}
              className="bg-gray-50"
            />
          </View>

          {isEditing && (
            <View className="flex-row gap-3 pt-4 border-t border-gray-200 mt-4">
              <Button variant="outline" onPress={handleCancelClick} className="flex-1">
                <View className="flex-row items-center gap-2">
                  <X size={16} color="#6B7280" />
                  <Text className="text-gray-700">Cancel</Text>
                </View>
              </Button>
              <Button onPress={handleApplyClick} className="flex-1">
                <View className="flex-row items-center gap-2">
                  <Check size={16} color="#fff" />
                  <Text className="text-white">Apply</Text>
                </View>
              </Button>
            </View>
          )}
        </View>
      </CardContent>
    </Card>
  );
};
