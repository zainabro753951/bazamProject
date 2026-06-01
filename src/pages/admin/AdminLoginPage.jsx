import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  ArrowLeft,
} from 'lucide-react'

const adminLoginSchema = z.object({
  email: z.string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase and number"),
  rememberMe: z.boolean().optional()
})

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [failedAttempts, setFailedAttempts] = useState(0)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  })

  const onSubmit = async (data) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Mock validation - replace with real API
      if (data.email === "admin@bazm.inn" && data.password === "Admin1234") {
        // Success
        const token = "mock-jwt-token-" + Date.now()
        if (data.rememberMe) {
          localStorage.setItem("admin_token", token)
        } else {
          sessionStorage.setItem("admin_token", token)
        }
        toast.success("Welcome back, Admin!")
        navigate("/admin")
      } else {
        // Failed
        setFailedAttempts((prev) => prev + 1)
        setError("password", {
          message: "Invalid credentials. Please try again.",
        })
        if (failedAttempts >= 2) {
          toast.error("Too many failed attempts. Please wait.")
        }
      }
    } catch (error) {
      toast.error("Login failed. Please try again.")
    }
  }

  const remainingAttempts = Math.max(0, 3 - failedAttempts)

  return (
    <div className="min-h-screen bg-[#0a0503] relative overflow-hidden flex items-center justify-center px-4 py-12">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0503] via-[#1a0e05] to-[#0a0503]" />

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-20 left-20 w-72 h-72 rounded-full bg-[#8B5E3C]/20 blur-[100px]"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-[#6B4226]/20 blur-[120px]"
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative max-w-md w-full"
      >
        <div className="relative bg-[#1a0e05]/80 backdrop-blur-2xl border border-[#8B5E3C]/30 rounded-2xl p-8 sm:p-10 shadow-[0_25px_100px_rgba(0,0,0,0.5)] overflow-hidden">
          {/* Inner Glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8B5E3C]/10 to-transparent pointer-events-none" />

          <div className="relative z-10">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              {/* Logo */}
              <div className="w-20 h-20 rounded-full bg-[#8B5E3C]/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-[#8B5E3C]" />
              </div>

              <h1 className="text-3xl font-black text-white">
                <span className="bg-gradient-to-r from-[#C4A882] to-[#D4A574] bg-clip-text text-transparent">
                  Admin Portal
                </span>
              </h1>
              <p className="text-[#C4A882] text-sm mt-2">
                Bazm.inn Management System
              </p>
            </motion.div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#8B5E3C]/40 to-transparent my-8" />

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="text-[#C4A882] text-sm font-semibold mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B5E3C] w-5 h-5" />
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="admin@bazm.inn"
                    className="w-full pl-12 pr-4 py-3.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#C4A882]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-base"
                    autoComplete="email"
                  />
                </div>
                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="text-[#C4A882] text-sm font-semibold mb-2 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B5E3C] w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-3.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#C4A882]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-base"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C4A882] hover:text-white transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <AnimatePresence>
                  {errors.password && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-red-400 text-xs mt-1.5 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.password.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Remember Me + Forgot Password */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-between mt-4"
              >
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("rememberMe")}
                    className="w-4 h-4 rounded border-2 border-[#8B5E3C]/40 bg-transparent checked:bg-[#8B5E3C] checked:border-[#8B5E3C] accent-[#8B5E3C] cursor-pointer"
                  />
                  <span className="text-[#C4A882] text-sm">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => toast.info("Password reset link sent to your email")}
                  className="text-[#8B5E3C] hover:text-[#C4A882] text-sm font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </motion.div>

              {/* Failed Attempts Warning */}
              <AnimatePresence>
                {failedAttempts > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-red-500/10 border border-red-500/30 rounded-lg p-3"
                  >
                    <p className="text-red-400 text-xs text-center">
                      {remainingAttempts > 0
                        ? `${remainingAttempts} attempt${remainingAttempts > 1 ? "s" : ""} remaining`
                        : "Account temporarily locked. Please try again later."}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.button
                  type="submit"
                  disabled={isSubmitting || remainingAttempts === 0}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white font-bold text-base shadow-[0_10px_40px_rgba(139,94,60,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    "Sign In to Dashboard"
                  )}
                </motion.button>
              </motion.div>
            </form>

            {/* Security Notice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 pt-6 border-t border-[#8B5E3C]/20"
            >
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-[#8B5E3C] flex-shrink-0 mt-0.5" />
                <p className="text-[#C4A882]/70 text-xs">
                  This is a secure admin area. All activities are logged and monitored.
                </p>
              </div>
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-center"
            >
              <button
                onClick={() => navigate("/")}
                className="text-[#C4A882]/60 hover:text-[#C4A882] text-sm flex items-center justify-center gap-2 mx-auto transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Website
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
