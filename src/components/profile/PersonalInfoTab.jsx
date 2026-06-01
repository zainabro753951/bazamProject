import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const profileSchema = z.object({
  fullName: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\+92[0-9]{10}$/, 'Use format +92XXXXXXXXXX'),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['male', 'female', 'other']).optional(),
  city: z.string().min(1, 'City is required'),
  address: z.string().min(10, 'Address too short').optional(),
});

const defaultValues = {
  fullName: 'Ali Ahmed',
  email: 'ali@example.com',
  phone: '+923001234567',
  dateOfBirth: '',
  gender: '',
  city: 'Karachi',
  address: '',
};

export default function PersonalInfoTab() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  // Load user data on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('bazm_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        reset({
          ...defaultValues,
          ...parsedUser,
        });
      } catch {
        reset(defaultValues);
      }
    }
  }, [reset]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Save to localStorage
      localStorage.setItem('bazm_user', JSON.stringify(data));
      toast.success('Profile updated successfully!');
    } catch {
      toast.error('Failed to update profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = 'input-dark w-full text-base';
  const labelClasses = 'text-[#C4A882] text-sm font-semibold mb-2 block';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-2xl font-bold text-white mb-6">Personal Information</h2>
      <p className="text-[#C4A882] text-sm mb-8">
        Manage your personal details and contact information.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid md:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label className={labelClasses}>Full Name</label>
            <input
              type="text"
              {...register('fullName')}
              className={inputClasses}
              placeholder="Enter your full name"
            />
            {errors.fullName && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className={labelClasses}>Email Address</label>
            <input
              type="email"
              {...register('email')}
              disabled
              className={`${inputClasses} opacity-60 cursor-not-allowed`}
              placeholder="your@email.com"
            />
            <p className="text-[#C4A882]/60 text-xs mt-1.5">
              Email cannot be changed
            </p>
            {errors.email && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className={labelClasses}>Phone Number</label>
            <input
              type="tel"
              {...register('phone')}
              className={inputClasses}
              placeholder="+923001234567"
            />
            {errors.phone && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Date of Birth */}
          <div>
            <label className={labelClasses}>Date of Birth</label>
            <input
              type="date"
              {...register('dateOfBirth')}
              className={inputClasses}
            />
            {errors.dateOfBirth && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.dateOfBirth.message}
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className={labelClasses}>Gender</label>
            <select {...register('gender')} className={inputClasses}>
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
            {errors.gender && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.gender.message}
              </p>
            )}
          </div>

          {/* City */}
          <div>
            <label className={labelClasses}>City</label>
            <select {...register('city')} className={inputClasses}>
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
            {errors.city && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.city.message}
              </p>
            )}
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className={labelClasses}>Address</label>
            <textarea
              {...register('address')}
              rows={3}
              className={`${inputClasses} resize-none`}
              placeholder="Enter your full address (min 10 characters)"
            />
            {errors.address && (
              <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.address.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8">
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-8 py-3 btn-gradient rounded-xl font-bold text-white disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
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
  );
}
