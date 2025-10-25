import ProfileSettingsView from './profile-settings';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Profile Settings'),
};

export default function ProfileSettingsFormPage() {
  return <ProfileSettingsView />;
}
