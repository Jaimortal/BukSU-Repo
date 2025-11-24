import { useState } from 'react';
import { Mail, Lock, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import logoImage from '../Image/logo.png';

interface AdminLoginProps {
  onLogin: (email: string) => void;
  onBackToStudent?: () => void;
}

export function AdminLogin({ onLogin, onBackToStudent }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Demo credentials - in production, this would be handled by backend
    if (email === 'admin@buksu.edu.ph' && password === 'admin123') {
      onLogin(email);
    } else {
      setError('Invalid credentials. Try admin@buksu.edu.ph / admin123');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#151b32] via-[#1a2342] to-[#151b32] flex items-center justify-center p-4">
      <div className="absolute inset-0"></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-4">
              <img src={logoImage} alt="Four Axis Logo" className="w-full h-full object-contain rounded-full" />
            </div>
            <div className="flex text-center justify-center gap-2 mb-2">
              <h1 className="text-[#151b32] font-bold font text-lg">Admin Portal</h1>
            </div>
            <p className="text-gray-600">Four Axis AI Assistant</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Admin Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@buksu.edu.ph"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#151b32] to-[#4e92b6] hover:from-[#1a2342] hover:to-[#3d7a98] text-white"
            >
              Sign In as Admin
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-2">Demo Credentials:</p>
            <p className="text-xs text-gray-700">Email: admin@buksu.edu.ph</p>
            <p className="text-xs text-gray-700">Password: admin123</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-white text-sm">
          <p className="opacity-75 mt-1">Bukidnon State University</p>
          <p className="opacity-90">Powered by Four Axis AI Chatbot Technology</p>
        </div>
      </div>
    </div>
  );
}