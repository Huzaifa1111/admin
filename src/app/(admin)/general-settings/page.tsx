
import { metaObject } from '@/config/site.config';
import SettingsForm from './settings-form';

export const metadata = {
  ...metaObject('General Settings'),
};

export default function SettingsFormPage() {
  return <SettingsForm/>;
}
