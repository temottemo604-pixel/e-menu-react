import { useState } from 'react';
import axios from 'axios';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useTheme } from '@/contexts/ThemeContext';
import { ChefHat, Eye, EyeOff, Mail, Lock, User, Phone, MapPin, ArrowRight, CheckCircle } from 'lucide-react';

export default function Register() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    restaurantName: '',
    ownerName: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      setLoading(false);
      return;
    }

    try {
      const csrf = await axios.get('/api/auth/csrf-token', { withCredentials: true });
      const token = csrf.data?.token;
      const payload = {
        restaurantName: formData.restaurantName,
        ownerName: formData.ownerName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        password: formData.password,
      };
      const res = await axios.post('/api/auth/register', payload, { withCredentials: true, headers: { 'X-CSRF-Token': token } });
      if (res.data?.ok) {
        setSuccess(true);
        setTimeout(() => { window.location.href = '/login'; }, 1500);
      } else {
        setError(res.data?.message || 'حدث خطأ أثناء التسجيل');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'حدث خطأ أثناء التسجيل');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className={`min-h-screen transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-slate-950 to-slate-900'
          : 'bg-gradient-to-br from-slate-50 to-slate-100'
      } flex items-center justify-center px-4`}>
        <Card className={`w-full max-w-md text-center p-8 animate-scale-up ${
          theme === 'dark'
            ? 'bg-slate-800 border-slate-700'
            : 'bg-white'
        }`}>
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">تم التسجيل بنجاح!</h2>
          <p className={`mb-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            سيتم توجيهك إلى صفحة تسجيل الدخول
          </p>
          <div className="animate-pulse">
            <div className="h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
          </div>
        </Card>
      </div>
    );
  }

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

      {/* Register Form */}
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12">
        <Card className={`w-full max-w-2xl transition-colors animate-scale-up ${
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
              <h1 className="text-3xl font-bold mb-2">إنشاء حساب جديد</h1>
              <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                سجل مطعمك على منصة E-Menu الآن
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

              {/* Restaurant Name */}
              <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <label className="text-sm font-semibold">اسم المطعم</label>
                <div className="relative">
                  <ChefHat className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                  <Input
                    type="text"
                    name="restaurantName"
                    placeholder="مطعم الذوق الشامي"
                    value={formData.restaurantName}
                    onChange={handleChange}
                    className={`pr-10 h-12 transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500'
                        : 'bg-slate-100 border-slate-300 focus:border-orange-500'
                    }`}
                  />
                </div>
              </div>

              {/* Owner Name */}
              <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
                <label className="text-sm font-semibold">اسم المالك</label>
                <div className="relative">
                  <User className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                  <Input
                    type="text"
                    name="ownerName"
                    placeholder="أحمد محمد"
                    value={formData.ownerName}
                    onChange={handleChange}
                    className={`pr-10 h-12 transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500'
                        : 'bg-slate-100 border-slate-300 focus:border-orange-500'
                    }`}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <label className="text-sm font-semibold">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                  <Input
                    type="email"
                    name="email"
                    placeholder="example@restaurant.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`pr-10 h-12 transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500'
                        : 'bg-slate-100 border-slate-300 focus:border-orange-500'
                    }`}
                  />
                </div>
              </div>

              {/* Phone & City */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
                  <label className="text-sm font-semibold">رقم الهاتف</label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="+963 11 123 4567"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`pr-10 h-12 transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500'
                          : 'bg-slate-100 border-slate-300 focus:border-orange-500'
                      }`}
                    />
                  </div>
                </div>

                <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <label className="text-sm font-semibold">المدينة</label>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className={`pr-10 h-12 w-full rounded-lg transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-700 border-slate-600 text-white focus:border-orange-500'
                          : 'bg-slate-100 border-slate-300 focus:border-orange-500'
                      }`}
                    >
                      <option value="">اختر المدينة</option>
                      <option value="damascus">دمشق</option>
                      <option value="aleppo">حلب</option>
                      <option value="latakia">اللاذقية</option>
                      <option value="homs">حمص</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
                <label className="text-sm font-semibold">كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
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

              {/* Confirm Password */}
              <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <label className="text-sm font-semibold">تأكيد كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`pr-10 pl-10 h-12 transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500'
                        : 'bg-slate-100 border-slate-300 focus:border-orange-500'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute left-3 top-3 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2 animate-fade-in-up" style={{ animationDelay: '0.45s' }}>
                <input type="checkbox" className="w-4 h-4 mt-1 rounded" />
                <span className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  أوافق على{' '}
                  <a href="#" className="text-orange-500 hover:text-orange-600">
                    شروط الخدمة
                  </a>
                  {' '}و{' '}
                  <a href="#" className="text-orange-500 hover:text-orange-600">
                    سياسة الخصوصية
                  </a>
                </span>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 text-white font-semibold transition-all animate-fade-in-up mt-6"
                style={{ animationDelay: '0.5s' }}
              >
                {loading ? 'جاري التسجيل...' : 'إنشاء الحساب'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>

            {/* Login Link */}
            <p className={`text-center text-sm mt-6 animate-fade-in-up ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`} style={{ animationDelay: '0.55s' }}>
              هل لديك حساب بالفعل؟{' '}
              <Link href="/login">
                <a className="text-orange-500 hover:text-orange-600 font-semibold transition-colors">
                  تسجيل الدخول
                </a>
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

