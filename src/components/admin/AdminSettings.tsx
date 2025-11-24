import { Switch } from '@headlessui/react'
import { Moon, Sun, User, Lock } from 'lucide-react';
import { Button } from '../ui/button';
// import { Switch } from '@radix-ui/react-switch';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Separator } from '../ui/separator';

interface AdminSettingsProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  adminEmail: string;
}

export function AdminSettings({ darkMode, onToggleDarkMode, adminEmail }: AdminSettingsProps) {
  const handleChangePassword = () => {
    // In production, this would open a password change modal (BACKEND)
    alert('Password change functionality would be implemented here with proper backend integration.');
  };

  const handleUpdateProfile = () => {
    // In production, this would open a profile update modal (BACKEND)
    alert('Profile update functionality would be implemented here.');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">Admin Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your admin account preferences
        </p>
      </div>

      {/* Appearance */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-gray-900 dark:text-white mb-4">Appearance</h2>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? (
              <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            ) : (
              <Sun className="w-5 h-5 text-gray-600" />
            )}
            <div>
              <Label htmlFor="dark-mode" className="text-gray-900 dark:text-white cursor-pointer">
                Dark Mode
              </Label>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Use dark theme for the admin panel
              </p>
            </div>
          </div>
          <Switch
            id="dark-mode"
            checked={darkMode}
            onChange={onToggleDarkMode}
            className={`${darkMode ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}
          >
            <span
              className={`${darkMode ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
            />
          </Switch>
        </div>
      </div>

      {/* Profile */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-gray-900 dark:text-white mb-4">Profile Information</h2>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="admin-email">Admin Email</Label>
            <Input
              id="admin-email"
              type="email"
              value={adminEmail}
              disabled
              className="bg-gray-50 dark:bg-gray-700"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Contact IT Services to change your admin email
            </p>
          </div>

          <Button
            variant="outline"
            onClick={handleUpdateProfile}
            className="w-full justify-start"
          >
            <User className="w-5 h-5 mr-3" />
            Update Profile Information
          </Button>
        </div>
      </div>

      {/* Security */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-gray-900 dark:text-white mb-4">Security</h2>
        
        <div className="space-y-4">
          <Button
            variant="outline"
            onClick={handleChangePassword}
            className="w-full justify-start"
          >
            <Lock className="w-5 h-5 mr-3" />
            Change Password
          </Button>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            It's recommended to change your password regularly for security
          </p>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-gray-900 dark:text-white mb-4">System Information</h2>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Version</span>
            <span className="text-gray-900 dark:text-white">1.0.0 (Admin Panel MVP)</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Powered By</span>
            <span className="text-gray-900 dark:text-white">Four Axis AI</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Institution</span>
            <span className="text-gray-900 dark:text-white">Bukidnon State University</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Last Login</span>
            <span className="text-gray-900 dark:text-white">Today</span>
          </div>
        </div>
      </div>

      {/* Support */}
      <div className="bg-gradient-to-r from-[#151b32] to-[#4e92b6] rounded-xl p-6 text-white">
        <h3 className="mb-2">Need Technical Support?</h3>
        <p className="opacity-90 text-sm mb-4">
          If you encounter any issues or need assistance with the admin panel, please contact:
        </p>
        <ul className="space-y-2 text-sm opacity-90">
          <li>📧 Email: admin-support@buksu.edu.ph</li>
          <li>📞 Phone: (088) 813-5661 ext. 123</li>
          <li>💻 IT Services Office - Admin Building</li>
        </ul>
      </div>
    </div>
  );
}
