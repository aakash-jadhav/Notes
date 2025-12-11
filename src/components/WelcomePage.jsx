import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { setCurrentUser } from '../utils/storage';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

const WelcomePage = ({ onUserSet }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const userName = data.userName.trim();
    if (userName) {
      setCurrentUser(userName);
      setTimeout(() => {
        onUserSet(userName);
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Chat Icon - Bottom Right */}
      <motion.div
        className="fixed bottom-6 right-6 z-10"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
      >
        <div className="w-14 h-14 bg-teal-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-teal-600 transition-colors">
          <MessageCircle className="w-7 h-7 text-white" />
        </div>
      </motion.div>

      <div className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Left Side - Content */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gray-800">QuickNote</span>
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="text-gray-800">Capture Your Ideas</span>
              <br />
              <span className="text-teal-500">Instantly.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-md">
              Your personal space for thoughts, ideas, and reminders. Start organizing your life, one note at a time.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex gap-3">
              <input
                {...register('userName', {
                  required: 'Name is required',
                  minLength: {
                    value: 2,
                    message: 'Name must be at least 2 characters'
                  }
                })}
                type="text"
                id="userName"
                className="flex-1 px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white text-gray-900 outline-none transition text-lg"
                placeholder="What is your name?"
                autoFocus
              />
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 bg-gray-800 hover:bg-gray-900 text-white font-semibold rounded-xl flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isSubmitting ? 'Starting...' : (
                  <>
                    Start Noting
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </div>
            {errors.userName && (
              <p className="text-sm text-red-600">
                {errors.userName.message}
              </p>
            )}
          </form>
        </motion.div>

        {/* Right Side - Illustration */}
        <motion.div
          className="hidden md:flex items-center justify-center relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative w-full max-w-lg">
            {/* Background - Light Peach/Beige */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl"></div>
            
            {/* Bulletin Board */}
            <div className="relative bg-amber-100 rounded-2xl p-8 shadow-2xl border-4 border-amber-200">
              {/* Sticky Notes Grid */}
              <div className="grid grid-cols-4 gap-3">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="bg-yellow-200 rounded-sm p-2 shadow-md"
                    style={{
                      transform: `rotate(${Math.random() * 6 - 3}deg)`,
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.3 }}
                  >
                    <div className="space-y-1">
                      <div className="h-1 bg-yellow-300 rounded w-3/4"></div>
                      <div className="h-1 bg-yellow-300 rounded w-1/2"></div>
                      <div className="h-1 bg-yellow-300 rounded w-2/3"></div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Person Illustration - Simplified */}
              <motion.div
                className="absolute -bottom-8 -right-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <svg width="200" height="250" viewBox="0 0 200 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Person Body - Teal Green */}
                  <ellipse cx="100" cy="180" rx="40" ry="50" fill="#14B8A6" />
                  {/* Head */}
                  <circle cx="100" cy="80" r="35" fill="#D4A574" />
                  {/* Hair */}
                  <path d="M 65 80 Q 65 50 100 50 Q 135 50 135 80" fill="#8B4513" />
                  {/* Arm Raising */}
                  <ellipse cx="130" cy="120" rx="8" ry="35" fill="#14B8A6" transform="rotate(-45 130 120)" />
                  {/* Hand with Note */}
                  <motion.g
                    initial={{ y: 0 }}
                    animate={{ y: [-5, 0, -5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <circle cx="150" cy="100" r="12" fill="#D4A574" />
                    <rect x="145" y="85" width="20" height="25" rx="2" fill="#FEF08A" />
                    <path d="M 145 90 L 165 90 M 145 95 L 160 95 M 145 100 L 155 100" stroke="#FCD34D" strokeWidth="1" />
                  </motion.g>
                  {/* Legs */}
                  <ellipse cx="85" cy="220" rx="8" ry="25" fill="#8B4513" />
                  <ellipse cx="115" cy="220" rx="8" ry="25" fill="#8B4513" />
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WelcomePage;
