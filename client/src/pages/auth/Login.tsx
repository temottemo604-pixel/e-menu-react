import { useState } from 'react';
import axios from 'axios';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useTheme } from '@/contexts/ThemeContext';
import { ChefHat, Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const csrf = await axios.get('/api/auth/csrf-token', { withCredentials: true });
      const token = csrf.data?.token;
      const res = await axios.post('/api/auth/login', { email, password }, { withCredentials: true, headers: { 'X-CSRF-Token': token } });
      if (res.data?.ok) {
        window.location.href = '/dashboard/restaurant';
      } else {
        setError(res.data?.message || 'فشل تسجيل الدخول');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'فشل تسجيل الدخول');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 scroll-smooth ${
      theme === 'dark'
        ? 'bg-gradient-to-br from-slate-950 to-slate-900'
        : 'bg-gradient-to-br from-slate-50 to-slate-100'
    }`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 backdrop-blur-md transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-slate-900/80 border-b border-slate-800'
          : 'bg-white/80 border-b border-slate-200'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <Link href="/">
            <a className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              <ChefHat className="w-8 h-8 text-orange-500" />
              E-Menu
            </a>
          </Link>
        </div>
      </header>

      {/* Login Form */}
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12">
        <Card className={`w-full max-w-md transition-colors animate-scale-up ${
          theme === 'dark'
            ? 'bg-slate-800 border-slate-700'
            : 'bg-white'
        }`}>
          <div className="p-8">
            {/* Title */}
            <div className="text-center mb-8 animate-fade-in-up">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-500 mb-4">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2">تسجيل الدخول</h1>
              <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                أدخل بيانات حسابك للمتابعة
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Error Message */}
              {error && (
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm animate-shake">
                  {error}
                </div>
              )}

              {/* Email Field */}
              <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <label className="text-sm font-semibold">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="example@restaurant.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`pr-10 h-12 transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500'
                        : 'bg-slate-100 border-slate-300 focus:border-orange-500'
                    }`}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <label className="text-sm font-semibold">كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`pr-10 pl-10 h-12 transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500'
                        : 'bg-slate-100 border-slate-300 focus:border-orange-500'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-3 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded" />
                  <span>تذكرني</span>
                </label>
                <a href="#" className="text-orange-500 hover:text-orange-600 transition-colors">
                  هل نسيت كلمة المرور؟
                </a>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 text-white font-semibold transition-all animate-fade-in-up mt-6"
                style={{ animationDelay: '0.4s' }}
              >
                {loading ? 'جاري التحميل...' : 'تسجيل الدخول'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className={`absolute inset-0 flex items-center ${
                theme === 'dark' ? 'border-slate-700' : 'border-slate-300'
              }`}>
                <div className={`w-full border-t ${
                  theme === 'dark' ? 'border-slate-700' : 'border-slate-300'
                }`}></div>
              </div>
              <div className={`relative flex justify-center text-sm ${
                theme === 'dark' ? 'bg-slate-800' : 'bg-white'
              }`}>
                <span className={`px-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  أو
                </span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <Button
                variant="outline"
                className={`h-10 transition-all ${
                  theme === 'dark'
                    ? 'border-slate-700 hover:bg-slate-700'
                    : 'border-slate-300 hover:bg-slate-100'
                }`}
              >
                Google
              </Button>
              <Button
                variant="outline"
                className={`h-10 transition-all ${
                  theme === 'dark'
                    ? 'border-slate-700 hover:bg-slate-700'
                    : 'border-slate-300 hover:bg-slate-100'
                }`}
              >
                Facebook
              </Button>
            </div>

            {/* Register Link */}
            <p className={`text-center text-sm animate-fade-in-up ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`} style={{ animationDelay: '0.5s' }}>
              ليس لديك حساب؟{' '}
              <Link href="/register">
                <a className="text-orange-500 hover:text-orange-600 font-semibold transition-colors">
                  إنشاء حساب جديد
                </a>
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

