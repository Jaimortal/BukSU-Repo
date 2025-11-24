import { useState, useEffect } from 'react';
import { Save, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

export interface FooterContacts {
  headerText: string;
  descriptionText: string;
  location: string;
  itServices: string;
  contactNumber: string;
  email: string;
}

interface FooterContactsEditorProps {
  contacts: FooterContacts;
  onSave: (contacts: FooterContacts) => void;
}

export function FooterContactsEditor({ contacts, onSave }: FooterContactsEditorProps) {
  const [formData, setFormData] = useState<FooterContacts>(contacts);
  const [showPreview, setShowPreview] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    const hasChanged = JSON.stringify(formData) !== JSON.stringify(contacts);
    setHasChanges(hasChanged);
  }, [formData, contacts]);

  const handleSave = () => {
    onSave(formData);
    setHasChanges(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-2">Footer Contact Information</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Edit the contact information displayed to students and visitors
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowPreview(!showPreview)}
          >
            <Eye className="w-5 h-5 mr-2" />
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </Button>
          <Button
            onClick={handleSave}
            disabled={!hasChanges}
            className="bg-gradient-to-r from-[#151b32] to-[#4e92b6]"
          >
            <Save className="w-5 h-5 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-gray-900 dark:text-white mb-4">Edit Information</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="headerText">Header Text</Label>
              <Input
                id="headerText"
                placeholder="e.g., Need More Help?"
                value={formData.headerText}
                onChange={(e) => setFormData({ ...formData, headerText: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="descriptionText">Description Text</Label>
              <Textarea
                id="descriptionText"
                placeholder="e.g., If you can't find the information you're looking for..."
                value={formData.descriptionText}
                onChange={(e) => setFormData({ ...formData, descriptionText: e.target.value })}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g., Admin Building - Information Desk"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="itServices">IT Services</Label>
              <Input
                id="itServices"
                placeholder="e.g., IT Services - Technical Support"
                value={formData.itServices}
                onChange={(e) => setFormData({ ...formData, itServices: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactNumber">Contact Number</Label>
              <Input
                id="contactNumber"
                placeholder="e.g., (088) 813-5661"
                value={formData.contactNumber}
                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="e.g., info@buksu.edu.ph"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Preview */}
        {showPreview && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-gray-900 dark:text-white mb-4">Live Preview</h2>
            <div className="bg-gradient-to-r from-[#151b32] to-[#4e92b6] rounded-xl p-6 text-white">
              <h3 className="mb-2">{formData.headerText}</h3>
              <p className="opacity-90 mb-4 text-sm">
                {formData.descriptionText}
              </p>
              <ul className="space-y-2 text-sm opacity-90">
                <li>📍 {formData.location}</li>
                <li>💻 {formData.itServices}</li>
                <li>📞 Contact: {formData.contactNumber}</li>
                <li>📧 Email: {formData.email}</li>
              </ul>
            </div>
          </div>
        )}

        {/* Info Card when preview is hidden */}
        {!showPreview && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-gray-900 dark:text-white mb-4">Current Information</h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-600 dark:text-gray-400 mb-1">Header</p>
                <p className="text-gray-900 dark:text-white">{contacts.headerText}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 mb-1">Description</p>
                <p className="text-gray-900 dark:text-white">{contacts.descriptionText}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 mb-1">Location</p>
                <p className="text-gray-900 dark:text-white">{contacts.location}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 mb-1">IT Services</p>
                <p className="text-gray-900 dark:text-white">{contacts.itServices}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 mb-1">Contact Number</p>
                <p className="text-gray-900 dark:text-white">{contacts.contactNumber}</p>
              </div>
              <div>
                <p className="text-gray-600 dark:text-gray-400 mb-1">Email</p>
                <p className="text-gray-900 dark:text-white">{contacts.email}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save Notification */}
      {hasChanges && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <p className="text-yellow-800 dark:text-yellow-200 text-sm">
            You have unsaved changes. Don't forget to click "Save Changes" to apply your updates.
          </p>
        </div>
      )}
    </div>
  );
}
