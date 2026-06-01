import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ParticleOverlay from '@/components/ParticleOverlay';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Camera,
  ChevronRight,
  Eye,
  EyeOff,
  Home,
  Loader2,
  Lock,
  LogOut,
  ShoppingBag,
  Ticket,
  User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

/* ─────────────── ZOD SCHEMAS ─────────────── */
const profileSchema = z.object({
  fullName: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\+92[0-9]{10}$/, 'Use format +92XXXXXXXXXX'),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['male', 'female', 'other']).optional(),
  city: z.string().min(1, 'City is required'),
  address: z.string().min(10, 'Address too short').optional(),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password required'),
    newPassword: z
      .string()
      .min(8, 'Min 8 characters')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Must include uppercase, lowercase, number'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

/* ─────────────── PASSWORD STRENGTH HELPER ─────────────── */
function getPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return { label: 'Weak', color: 'bg-red-500', width: '33%' };
  if (score <= 4) return { label: 'Medium', color: 'bg-yellow-500', width: '66%' };
  return { label: 'Strong', color: 'bg-emerald-500', width: '100%' };
}

/* ─────────────── TAB CONFIG ─────────────── */
const TABS = [
  { id: 'profile', label: 'Personal Info', icon: User },
  { id: 'password', label: 'Change Password', icon: Lock },
  { id: 'orders', label: 'My Orders', icon: ShoppingBag },
  { id: 'tickets', label: 'My Tickets', icon: Ticket },
  { id: 'logout', label: 'Logout', icon: LogOut },
];

/* ─────────────── MAIN COMPONENT ─────────────── */
export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [userData, setUserData] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const fileInputRef = useRef(null);

  /* ── Profile Form ── */
  const {
    register: profileRegister,
    handleSubmit: handleProfileSubmit,
    formState: {
      errors: profileErrors,
      isSubmitting: isProfileSubmitting,
      isDirty: isProfileDirty,
    },
    reset: resetProfile,
    watch: watchProfile,
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: 'Ali Ahmed',
      email: 'ali@example.com',
      phone: '+923001234567',
      city: 'Karachi',
    },
  });

  /* ── Password Form ── */
  const {
    register: passwordRegister,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors, isSubmitting: isPasswordSubmitting },
    reset: resetPassword,
    watch: watchPassword,
  } = useForm({
    resolver: zodResolver(passwordSchema),
  });

  const newPasswordValue = watchPassword('newPassword') || '';
  const passwordStrength = getPasswordStrength(newPasswordValue);

  /* ── Fetch User Data ── */
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoadingUser(true);
        // Replace with your actual API call
        // const res = await fetch("/api/user/profile");
        // const data = await res.json();
        // setUserData(data);
        // resetProfile(data);
        // setAvatarPreview(data.avatar);

        // Mock data for demo
        await new Promise((r) => setTimeout(r, 600));
        const mockData = {
          fullName: 'Ali Ahmed',
          email: 'ali@example.com',
          phone: '+923001234567',
          dateOfBirth: '1995-06-15',
          gender: 'male',
          city: 'Karachi',
          address: 'House 123, Block A, Gulshan-e-Iqbal, Karachi',
        };
        setUserData(mockData);
        resetProfile(mockData);
        setAvatarPreview(
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face'
        );
      } catch (err) {
        toast.error('Failed to load profile data');
      } finally {
        setIsLoadingUser(false);
      }
    };
    fetchUser();
  }, [resetProfile]);

  /* ── Avatar Upload ── */
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image must be less than 2MB');
      return;
    }
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
      toast.success('Avatar updated (preview)');
    };
    reader.readAsDataURL(file);

    // TODO: Upload to server
    // const formData = new FormData();
    // formData.append("avatar", file);
    // fetch("/api/user/avatar", { method: "POST", body: formData });
  };

  /* ── Profile Submit ── */
  const onProfileSubmit = async (data) => {
    try {
      // TODO: Replace with actual API call
      // await fetch("/api/user/profile", { method: "PUT", body: JSON.stringify(data) });
      await new Promise((r) => setTimeout(r, 1200));
      setUserData(data);
      toast.success('Profile updated successfully');
      resetProfile(data);
    } catch (err) {
      toast.error(err.message || 'Failed to update profile');
    }
  };

  /* ── Password Submit ── */
  const onPasswordSubmit = async (data) => {
    try {
      // TODO: Replace with actual API call
      // await fetch("/api/user/password", { method: "PUT", body: JSON.stringify(data) });
      await new Promise((r) => setTimeout(r, 1200));
      toast.success('Password changed successfully');
      resetPassword();
    } catch (err) {
      toast.error(err.message || 'Failed to change password');
    }
  };

  /* ── Tab Switch with Unsaved Warning ── */
  const handleTabSwitch = (tabId) => {
    if (isProfileDirty && activeTab === 'profile' && tabId !== 'profile') {
      const confirmed = window.confirm('You have unsaved changes. Are you sure you want to leave?');
      if (!confirmed) return;
    }
    setActiveTab(tabId);
  };

  /* ── Logout ── */
  const handleLogout = () => {
    // TODO: Clear auth state
    // logout();
    toast.success('Logged out successfully');
    setShowLogoutModal(false);
    // navigate("/login");
    window.location.href = '/login';
  };

  /* ── Reusable Input Wrapper ── */
  const FormField = ({ label, error, children, className = '' }) => (
    <div className={className}>
      <label className="block text-[#C4A882] text-sm font-semibold mb-2">{label}</label>
      {children}
      {error && (
        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
          <AlertCircle className="w-3 h-3 flex-shrink-0" />
          {error.message}
        </p>
      )}
    </div>
  );

  /* ── Password Input with Toggle ── */
  const PasswordInput = ({ register, name, placeholder, error }) => {
    const [show, setShow] = useState(false);
    return (
      <FormField label={placeholder} error={error}>
        <div className="relative">
          <input
            type={show ? 'text' : 'password'}
            placeholder={placeholder}
            {...register(name)}
            className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 pr-12 text-white placeholder-[#8B5E3C]/40 focus:border-[#8B5E3C] outline-none transition-colors duration-200"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C4A882]/60 hover:text-[#C4A882] transition-colors"
          >
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </FormField>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0503] text-white relative overflow-x-hidden">
      <ParticleOverlay />
      <Navbar />

      <main className="pt-28 pb-20 px-4 max-w-6xl mx-auto min-h-screen">
        {/* ── Breadcrumb ── */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-sm mb-6"
        >
          <a
            href="/"
            className="text-[#C4A882]/70 hover:text-[#C4A882] transition-colors flex items-center gap-1"
          >
            <Home className="w-3.5 h-3.5" />
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#8B5E3C]/50" />
          <span className="text-[#8B5E3C]">Profile</span>
        </motion.nav>

        {/* ── Page Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-3xl md:text-4xl font-black text-white">
            My{' '}
            <span className="bg-linear-to-r from-[#8B5E3C] to-[#C4A882] bg-clip-text text-transparent">
              Profile
            </span>
          </h1>
          <p className="text-[#C4A882]/60 mt-2 text-sm">
            Manage your account settings and preferences
          </p>
        </motion.div>

        {/* ── Main Grid ── */}
        <div className="grid lg:grid-cols-4 gap-8 mt-10">
          {/* ═══════ LEFT SIDEBAR ═══════ */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 lg:sticky lg:top-28">
              {/* Avatar */}
              <div className="relative w-24 h-24 mx-auto">
                {isLoadingUser ? (
                  <div className="w-24 h-24 rounded-full border-4 border-[#8B5E3C]/30 bg-[#8B5E3C]/10 animate-pulse" />
                ) : (
                  <img
                    src={
                      avatarPreview ||
                      'https://ui-avatars.com/api/?name=Ali+Ahmed&background=8B5E3C&color=fff'
                    }
                    alt="Profile"
                    className="w-24 h-24 rounded-full border-4 border-[#8B5E3C]/30 object-cover"
                  />
                )}
                <button
                  onClick={handleAvatarClick}
                  className="absolute bottom-0 right-0 bg-[#8B5E3C] hover:bg-[#A07850] w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-lg cursor-pointer"
                  title="Change avatar"
                >
                  <Camera className="w-4 h-4 text-white" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>

              {/* Name & Email */}
              <div className="mt-4 text-center">
                <h3 className="text-white font-bold text-xl">
                  {isLoadingUser ? (
                    <span className="inline-block w-32 h-6 bg-[#8B5E3C]/10 rounded animate-pulse" />
                  ) : (
                    userData?.fullName || 'Ali Ahmed'
                  )}
                </h3>
                <p className="text-[#C4A882] text-sm mt-1">
                  {isLoadingUser ? (
                    <span className="inline-block w-40 h-4 bg-[#8B5E3C]/10 rounded animate-pulse" />
                  ) : (
                    userData?.email || 'ali@example.com'
                  )}
                </p>
              </div>

              {/* Tabs */}
              <div className="mt-6 space-y-2">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleTabSwitch(tab.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 text-white shadow-sm'
                          : 'text-[#C4A882] hover:bg-[#8B5E3C]/10 border border-transparent'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5" />
                      <span className="text-sm font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* ═══════ RIGHT CONTENT ═══════ */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {/* ── TAB: Personal Info ── */}
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 md:p-8"
                >
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <User className="w-5 h-5 text-[#8B5E3C]" />
                    Personal Information
                  </h2>

                  <form onSubmit={handleProfileSubmit(onProfileSubmit)}>
                    <div className="grid md:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <FormField label="Full Name" error={profileErrors.fullName}>
                        <input
                          type="text"
                          placeholder="Enter your full name"
                          {...profileRegister('fullName')}
                          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white placeholder-[#8B5E3C]/40 focus:border-[#8B5E3C] outline-none transition-colors duration-200"
                        />
                      </FormField>

                      {/* Email */}
                      <FormField label="Email Address" error={profileErrors.email}>
                        <input
                          type="email"
                          {...profileRegister('email')}
                          disabled
                          className="w-full bg-[#0a0503]/40 border border-[#8B5E3C]/10 rounded-xl px-4 py-3 text-[#C4A882]/60 cursor-not-allowed outline-none"
                        />
                        <p className="text-[#8B5E3C]/50 text-xs mt-1">Email cannot be changed</p>
                      </FormField>

                      {/* Phone */}
                      <FormField label="Phone Number" error={profileErrors.phone}>
                        <input
                          type="tel"
                          placeholder="+92XXXXXXXXXX"
                          {...profileRegister('phone')}
                          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white placeholder-[#8B5E3C]/40 focus:border-[#8B5E3C] outline-none transition-colors duration-200"
                        />
                      </FormField>

                      {/* Date of Birth */}
                      <FormField label="Date of Birth" error={profileErrors.dateOfBirth}>
                        <input
                          type="date"
                          {...profileRegister('dateOfBirth')}
                          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white focus:border-[#8B5E3C] outline-none transition-colors duration-200 [color-scheme:dark]"
                        />
                      </FormField>

                      {/* Gender */}
                      <FormField label="Gender" error={profileErrors.gender}>
                        <select
                          {...profileRegister('gender')}
                          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white focus:border-[#8B5E3C] outline-none transition-colors duration-200 appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-[#1a0e05]">
                            Select gender
                          </option>
                          <option value="male" className="bg-[#1a0e05]">
                            Male
                          </option>
                          <option value="female" className="bg-[#1a0e05]">
                            Female
                          </option>
                          <option value="other" className="bg-[#1a0e05]">
                            Other
                          </option>
                        </select>
                      </FormField>

                      {/* City */}
                      <FormField label="City" error={profileErrors.city}>
                        <select
                          {...profileRegister('city')}
                          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white focus:border-[#8B5E3C] outline-none transition-colors duration-200 appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-[#1a0e05]">
                            Select city
                          </option>
                          <option value="Karachi" className="bg-[#1a0e05]">
                            Karachi
                          </option>
                          <option value="Lahore" className="bg-[#1a0e05]">
                            Lahore
                          </option>
                          <option value="Islamabad" className="bg-[#1a0e05]">
                            Islamabad
                          </option>
                          <option value="Peshawar" className="bg-[#1a0e05]">
                            Peshawar
                          </option>
                        </select>
                      </FormField>

                      {/* Address */}
                      <FormField
                        label="Address"
                        error={profileErrors.address}
                        className="md:col-span-2"
                      >
                        <textarea
                          placeholder="Enter your full address"
                          rows={3}
                          {...profileRegister('address')}
                          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white placeholder-[#8B5E3C]/40 focus:border-[#8B5E3C] outline-none transition-colors duration-200 resize-none"
                        />
                      </FormField>
                    </div>

                    {/* Submit */}
                    <div className="mt-8">
                      <motion.button
                        type="submit"
                        disabled={isProfileSubmitting}
                        whileTap={{ scale: 0.98 }}
                        className="w-full sm:w-auto px-8 py-3 bg-linear-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] rounded-xl font-bold text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isProfileSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Updating...
                          </>
                        ) : (
                          'Update Profile'
                        )}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* ── TAB: Change Password ── */}
              {activeTab === 'password' && (
                <motion.div
                  key="password"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 md:p-8"
                >
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-[#8B5E3C]" />
                    Change Password
                  </h2>

                  <form onSubmit={handlePasswordSubmit(onPasswordSubmit)}>
                    <div className="space-y-5 max-w-md">
                      <PasswordInput
                        register={passwordRegister}
                        name="currentPassword"
                        placeholder="Current Password"
                        error={passwordErrors.currentPassword}
                      />

                      <div>
                        <PasswordInput
                          register={passwordRegister}
                          name="newPassword"
                          placeholder="New Password"
                          error={passwordErrors.newPassword}
                        />
                        {/* Strength Bar */}
                        {newPasswordValue.length > 0 && (
                          <div className="mt-2">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-[#C4A882]/60">Strength</span>
                              <span
                                className={`text-xs font-medium ${
                                  passwordStrength.label === 'Weak'
                                    ? 'text-red-400'
                                    : passwordStrength.label === 'Medium'
                                      ? 'text-yellow-400'
                                      : 'text-emerald-400'
                                }`}
                              >
                                {passwordStrength.label}
                              </span>
                            </div>
                            <div className="h-1.5 bg-[#8B5E3C]/10 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: passwordStrength.width }}
                                transition={{ duration: 0.3 }}
                                className={`h-full ${passwordStrength.color} rounded-full`}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <PasswordInput
                        register={passwordRegister}
                        name="confirmPassword"
                        placeholder="Confirm New Password"
                        error={passwordErrors.confirmPassword}
                      />
                    </div>

                    <div className="mt-8">
                      <motion.button
                        type="submit"
                        disabled={isPasswordSubmitting}
                        whileTap={{ scale: 0.98 }}
                        className="w-full sm:w-auto px-8 py-3 bg-linear-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] rounded-xl font-bold text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isPasswordSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Changing...
                          </>
                        ) : (
                          'Change Password'
                        )}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* ── TAB: My Orders ── */}
              {activeTab === 'orders' && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 md:p-8"
                >
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#8B5E3C]" />
                    My Orders
                  </h2>

                  {/* Last 3 Orders Preview */}
                  <div className="space-y-3">
                    {[
                      {
                        id: '#ORD-2024-001',
                        item: 'Premium Web Development Package',
                        date: 'May 15, 2024',
                        status: 'Completed',
                        amount: 'Rs. 45,000',
                      },
                      {
                        id: '#ORD-2024-002',
                        item: 'Logo Design Service',
                        date: 'May 20, 2024',
                        status: 'In Progress',
                        amount: 'Rs. 12,000',
                      },
                      {
                        id: '#ORD-2024-003',
                        item: 'SEO Optimization Plan',
                        date: 'May 25, 2024',
                        status: 'Pending',
                        amount: 'Rs. 18,500',
                      },
                    ].map((order) => (
                      <div
                        key={order.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#0a0503]/40 border border-[#8B5E3C]/10 rounded-xl hover:border-[#8B5E3C]/30 transition-colors"
                      >
                        <div>
                          <p className="text-white font-semibold text-sm">{order.item}</p>
                          <p className="text-[#C4A882]/50 text-xs mt-0.5">
                            {order.id} · {order.date}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span
                            className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                              order.status === 'Completed'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : order.status === 'In Progress'
                                  ? 'bg-blue-500/10 text-blue-400'
                                  : 'bg-yellow-500/10 text-yellow-400'
                            }`}
                          >
                            {order.status}
                          </span>
                          <span className="text-white font-bold text-sm">{order.amount}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href="/my-orders"
                    className="mt-6 inline-flex items-center gap-2 text-[#8B5E3C] hover:text-[#C4A882] transition-colors text-sm font-medium"
                  >
                    View All Orders
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>
              )}

              {/* ── TAB: My Tickets ── */}
              {activeTab === 'tickets' && (
                <motion.div
                  key="tickets"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 md:p-8"
                >
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-[#8B5E3C]" />
                    My Support Tickets
                  </h2>

                  <div className="space-y-3">
                    {[
                      {
                        id: '#TKT-2024-101',
                        subject: 'Payment Issue - Order #ORD-2024-003',
                        date: 'May 26, 2024',
                        priority: 'High',
                        status: 'Open',
                      },
                      {
                        id: '#TKT-2024-098',
                        subject: 'Request for Invoice',
                        date: 'May 22, 2024',
                        priority: 'Low',
                        status: 'Resolved',
                      },
                    ].map((ticket) => (
                      <div
                        key={ticket.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#0a0503]/40 border border-[#8B5E3C]/10 rounded-xl hover:border-[#8B5E3C]/30 transition-colors"
                      >
                        <div>
                          <p className="text-white font-semibold text-sm">{ticket.subject}</p>
                          <p className="text-[#C4A882]/50 text-xs mt-0.5">
                            {ticket.id} · {ticket.date}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded ${
                              ticket.priority === 'High'
                                ? 'bg-red-500/10 text-red-400'
                                : 'bg-blue-500/10 text-blue-400'
                            }`}
                          >
                            {ticket.priority}
                          </span>
                          <span
                            className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                              ticket.status === 'Open'
                                ? 'bg-yellow-500/10 text-yellow-400'
                                : 'bg-emerald-500/10 text-emerald-400'
                            }`}
                          >
                            {ticket.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href="/my-tickets"
                    className="mt-6 inline-flex items-center gap-2 text-[#8B5E3C] hover:text-[#C4A882] transition-colors text-sm font-medium"
                  >
                    View All Tickets
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>
              )}

              {/* ── TAB: Logout (triggers modal) ── */}
              {activeTab === 'logout' && (
                <motion.div
                  key="logout"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 md:p-8"
                >
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <LogOut className="w-5 h-5 text-[#8B5E3C]" />
                    Logout
                  </h2>
                  <p className="text-[#C4A882]/70 mb-6">
                    Are you sure you want to logout from your account?
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setActiveTab('profile')}
                      className="px-6 py-2.5 border border-[#8B5E3C]/30 rounded-xl text-[#C4A882] hover:bg-[#8B5E3C]/10 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <motion.button
                      onClick={() => setShowLogoutModal(true)}
                      whileTap={{ scale: 0.98 }}
                      className="px-6 py-2.5 bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 hover:bg-red-500/30 transition-colors cursor-pointer"
                    >
                      Logout
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <Footer />

      {/* ═══════ LOGOUT CONFIRMATION MODAL ═══════ */}
      <AnimatePresence>
        {showLogoutModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowLogoutModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a0e05] border border-[#8B5E3C]/30 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
            >
              <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogOut className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-lg font-bold text-white text-center mb-2">Confirm Logout</h3>
              <p className="text-[#C4A882]/70 text-sm text-center mb-6">
                Are you sure you want to logout? You will need to login again to access your
                account.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 py-2.5 border border-[#8B5E3C]/30 rounded-xl text-[#C4A882] hover:bg-[#8B5E3C]/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <motion.button
                  onClick={handleLogout}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-2.5 bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 hover:bg-red-500/30 transition-colors cursor-pointer font-medium"
                >
                  Logout
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
