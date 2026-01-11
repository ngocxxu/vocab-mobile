export type TUserProfile = {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: string;
  isActive: boolean;
};

export type TSettingsTab = 'account' | 'subjects' | 'notifications';
