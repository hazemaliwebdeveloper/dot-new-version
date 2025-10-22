import { useState, useEffect } from 'react';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SAUDI_CITIES } from '../data/cities';

interface FormData {
  firstName: string;
  lastName: string;
  whatsapp: string;
  email: string;
  brandName: string;
  entityType: string;
  medicalSpecialty: string;
  city: string;
  websiteUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
  snapchatUrl: string;
}

const RegistrationForm = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    whatsapp: '',
    email: '',
    brandName: '',
    entityType: '',
    medicalSpecialty: '',
    city: '',
    websiteUrl: '',
    instagramUrl: '',
    youtubeUrl: '',
    tiktokUrl: '',
    snapchatUrl: ''
  });

  const [showSpecialty, setShowSpecialty] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const needsSpecialty = formData.entityType === 'doctor' || formData.entityType === 'clinic';
    setShowSpecialty(needsSpecialty);

    if (!needsSpecialty) {
      setFormData(prev => ({ ...prev, medicalSpecialty: '' }));
    }
  }, [formData.entityType]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'الاسم الأول مطلوب';
    if (!formData.lastName.trim()) newErrors.lastName = 'الاسم الثاني مطلوب';
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'رقم الواتساب مطلوب';
    } else if (!/^(05|5)[0-9]{8}$/.test(formData.whatsapp.replace(/\s/g, ''))) {
      newErrors.whatsapp = 'رقم الواتساب غير صحيح';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }
    if (!formData.brandName.trim()) newErrors.brandName = 'اسم البراند مطلوب';
    if (!formData.entityType) newErrors.entityType = 'يرجى اختيار نوع الجهة';
    if (showSpecialty && !formData.medicalSpecialty.trim()) {
      newErrors.medicalSpecialty = 'التخصص الطبي مطلوب';
    }
    if (!formData.city) newErrors.city = 'المدينة مطلوبة';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase
        .from('form_submissions')
        .insert([
          {
            first_name: formData.firstName,
            last_name: formData.lastName,
            whatsapp_number: formData.whatsapp,
            email: formData.email,
            brand_name: formData.brandName,
            entity_type: formData.entityType,
            medical_specialty: formData.medicalSpecialty || null,
            city: formData.city,
            website_url: formData.websiteUrl || null,
            instagram_url: formData.instagramUrl || null,
            youtube_url: formData.youtubeUrl || null,
            tiktok_url: formData.tiktokUrl || null,
            snapchat_url: formData.snapchatUrl || null,
            otp_verified: false
          }
        ]);

      if (error) throw error;

      setSubmitSuccess(true);

      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          whatsapp: '',
          email: '',
          brandName: '',
          entityType: '',
          medicalSpecialty: '',
          city: '',
          websiteUrl: '',
          instagramUrl: '',
          youtubeUrl: '',
          tiktokUrl: '',
          snapchatUrl: ''
        });
        setSubmitSuccess(false);
      }, 3000);

    } catch (error) {
      console.error('Error submitting form:', error);
      alert('حدث خطأ في إرسال البيانات. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="backdrop-blur-lg bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-6 md:p-10 animate-slide-up">
        {submitSuccess ? (
          <div className="text-center py-12 animate-fade-in">
            <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-white mb-3">تم الإرسال بنجاح!</h3>
            <p className="text-blue-100 text-lg">سنتواصل معك قريباً عبر الواتساب</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="block text-white text-sm font-medium mb-2">
                  الاسم الأول <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/20 border ${errors.firstName ? 'border-red-400' : 'border-white/30'} rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all`}
                  placeholder="أدخل الاسم الأول"
                />
                {errors.firstName && <p className="text-red-300 text-sm mt-1">{errors.firstName}</p>}
              </div>

              <div className="form-group">
                <label className="block text-white text-sm font-medium mb-2">
                  الاسم الثاني <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/20 border ${errors.lastName ? 'border-red-400' : 'border-white/30'} rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all`}
                  placeholder="أدخل الاسم الثاني"
                />
                {errors.lastName && <p className="text-red-300 text-sm mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="block text-white text-sm font-medium mb-2">
                  رقم الواتساب <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/20 border ${errors.whatsapp ? 'border-red-400' : 'border-white/30'} rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all`}
                  placeholder="05XXXXXXXX"
                  dir="ltr"
                />
                {errors.whatsapp && <p className="text-red-300 text-sm mt-1">{errors.whatsapp}</p>}
              </div>

              <div className="form-group">
                <label className="block text-white text-sm font-medium mb-2">
                  البريد الإلكتروني <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/20 border ${errors.email ? 'border-red-400' : 'border-white/30'} rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all`}
                  placeholder="example@domain.com"
                  dir="ltr"
                />
                {errors.email && <p className="text-red-300 text-sm mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="form-group">
              <label className="block text-white text-sm font-medium mb-2">
                اسم البراند <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="brandName"
                value={formData.brandName}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/20 border ${errors.brandName ? 'border-red-400' : 'border-white/30'} rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all`}
                placeholder="أدخل اسم البراند"
              />
              {errors.brandName && <p className="text-red-300 text-sm mt-1">{errors.brandName}</p>}
            </div>

            <div className="form-group">
              <label className="block text-white text-sm font-medium mb-2">
                أنت تتحدث بالنيابة عن؟ <span className="text-red-400">*</span>
              </label>
              <select
                name="entityType"
                value={formData.entityType}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/20 border ${errors.entityType ? 'border-red-400' : 'border-white/30'} rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all`}
              >
                <option value="" className="bg-blue-900">اختر نوع الجهة</option>
                <option value="doctor" className="bg-blue-900">طبيب</option>
                <option value="clinic" className="bg-blue-900">عيادة</option>
                <option value="medical_center" className="bg-blue-900">مركز طبي</option>
                <option value="other" className="bg-blue-900">أخرى</option>
              </select>
              {errors.entityType && <p className="text-red-300 text-sm mt-1">{errors.entityType}</p>}
            </div>

            {showSpecialty && (
              <div className="form-group animate-slide-down">
                <label className="block text-white text-sm font-medium mb-2">
                  التخصص الطبي <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="medicalSpecialty"
                  value={formData.medicalSpecialty}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/20 border ${errors.medicalSpecialty ? 'border-red-400' : 'border-white/30'} rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all`}
                  placeholder="مثال: طب الأسنان، طب الأطفال، جراحة عامة"
                />
                {errors.medicalSpecialty && <p className="text-red-300 text-sm mt-1">{errors.medicalSpecialty}</p>}
              </div>
            )}

            <div className="form-group">
              <label className="block text-white text-sm font-medium mb-2">
                المدينة <span className="text-red-400">*</span>
              </label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/20 border ${errors.city ? 'border-red-400' : 'border-white/30'} rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all`}
              >
                <option value="" className="bg-blue-900">اختر المدينة</option>
                {SAUDI_CITIES.map(city => (
                  <option key={city} value={city} className="bg-blue-900">{city}</option>
                ))}
              </select>
              {errors.city && <p className="text-red-300 text-sm mt-1">{errors.city}</p>}
            </div>

            <div className="border-t border-white/20 pt-6">
              <h3 className="text-white text-lg font-semibold mb-4">روابط التواصل الاجتماعي (اختياري)</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="block text-white text-sm font-medium mb-2">الموقع الإلكتروني</label>
                  <input
                    type="url"
                    name="websiteUrl"
                    value={formData.websiteUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                    placeholder="https://example.com"
                    dir="ltr"
                  />
                </div>

                <div className="form-group">
                  <label className="block text-white text-sm font-medium mb-2">إنستجرام</label>
                  <input
                    type="url"
                    name="instagramUrl"
                    value={formData.instagramUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                    placeholder="https://instagram.com/username"
                    dir="ltr"
                  />
                </div>

                <div className="form-group">
                  <label className="block text-white text-sm font-medium mb-2">يوتيوب</label>
                  <input
                    type="url"
                    name="youtubeUrl"
                    value={formData.youtubeUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                    placeholder="https://youtube.com/channel"
                    dir="ltr"
                  />
                </div>

                <div className="form-group">
                  <label className="block text-white text-sm font-medium mb-2">تيك توك</label>
                  <input
                    type="url"
                    name="tiktokUrl"
                    value={formData.tiktokUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                    placeholder="https://tiktok.com/@username"
                    dir="ltr"
                  />
                </div>

                <div className="form-group md:col-span-2">
                  <label className="block text-white text-sm font-medium mb-2">سناب شات</label>
                  <input
                    type="url"
                    name="snapchatUrl"
                    value={formData.snapchatUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                    placeholder="https://snapchat.com/add/username"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>جاري الإرسال...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>ابدأ الآن</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
            max-height: 0;
          }
          to {
            opacity: 1;
            transform: translateY(0);
            max-height: 200px;
          }
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default RegistrationForm;
