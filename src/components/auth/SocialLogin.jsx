import { motion } from 'framer-motion';
import { FaChrome, FaFacebook } from 'react-icons/fa';

const SocialLogin = () => {
  const handleGoogle = () => {
    // window.location.href = '/api/auth/google'
    console.log('Google login');
  };

  const handleFacebook = () => {
    // window.location.href = '/api/auth/facebook'
    console.log('Facebook login');
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="button"
        onClick={handleGoogle}
        className="flex items-center justify-center gap-2 border border-[#8B5E3C]/30 py-3 rounded-xl
                   text-white hover:bg-[#8B5E3C]/10 transition-colors duration-200"
      >
        <FaChrome className="w-5 h-5 text-[#C4A882]" />
        <span className="text-sm font-medium">Google</span>
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="button"
        onClick={handleFacebook}
        className="flex items-center justify-center gap-2 border border-[#8B5E3C]/30 py-3 rounded-xl
                   text-white hover:bg-[#8B5E3C]/10 transition-colors duration-200"
      >
        <FaFacebook className="w-5 h-5 text-[#C4A882]" />
        <span className="text-sm font-medium">Facebook</span>
      </motion.button>
    </div>
  );
};

export default SocialLogin;
