import { FileText, Tag, Settings, Trash2, Menu, X, Plus, Heart, Moon, Sun, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getDarkMode, setDarkMode } from '../utils/storage';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ currentView, setCurrentView, userName, onToggleFavorite, favoritesOnly, onCreateNote, onThemeChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const darkMode = getDarkMode();
    setIsDarkMode(darkMode);
    
    // Check if desktop on mount and resize
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const menuItems = [
    { id: 'notes', label: 'Notes', icon: FileText },
    { id: 'tags', label: 'Tags', icon: Tag },
    { id: 'trash', label: 'Trash', icon: Trash2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleMenuClick = (viewId) => {
    setCurrentView(viewId);
    setIsMobileMenuOpen(false);
  };

  const handleToggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (onThemeChange) {
      onThemeChange(newDarkMode);
    }
  };

  // Circle clip-path animation variants (mobile only)
  const sidebarVariants = {
    closed: {
      clipPath: 'circle(0% at 100% 0%)',
      x: '-100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
      },
    },
    open: {
      clipPath: 'circle(150% at 100% 0%)',
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
      },
    },
    desktop: {
      clipPath: 'none',
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
      },
    },
  };

  const menuButtonVariants = {
    closed: { rotate: 0 },
    open: { rotate: 90 },
  };

  return (
    <>
      {/* Mobile Menu Button - Right Side */}
      <motion.button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={isMobileMenuOpen ? 'open' : 'closed'}
        variants={menuButtonVariants}
        transition={{ duration: 0.2 }}
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        ) : (
          <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        )}
      </motion.button>

      {/* Sidebar with Circle Clip-path Animation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.div
        className={`fixed lg:static inset-y-0 left-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-screen z-40 ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
        animate={isDesktop ? 'desktop' : isMobileMenuOpen ? 'open' : 'closed'}
        variants={sidebarVariants}
        initial={isDesktop ? 'desktop' : 'closed'}
      >
        {/* Collapse Toggle Button */}
        <motion.button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-4 z-10 p-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          )}
        </motion.button>

        {/* User Profile */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 dark:bg-blue-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              {userName ? userName.charAt(0).toUpperCase() : 'U'}
            </div>
            {!isCollapsed && (
              <motion.div
                className="flex-1 min-w-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <p className="text-xs text-gray-500 dark:text-gray-400">Welcome</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {userName || 'User'}
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        {!isCollapsed && (
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 space-y-2">
            <motion.button
              onClick={onCreateNote}
              className="w-full btn-gradient px-4 py-2 flex items-center justify-center gap-2 text-sm"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Plus className="w-4 h-4" />
              Create Note
            </motion.button>
            <motion.button
              onClick={onToggleFavorite}
              className={`w-full px-4 py-2 rounded-lg flex items-center justify-center gap-2 text-sm font-medium ${
                favoritesOnly
                  ? 'btn-gradient text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Heart className={`w-4 h-4 ${favoritesOnly ? 'fill-current' : ''}`} />
              Favorite
            </motion.button>
          </div>
        )}

        {/* Collapsed Action Buttons */}
        {isCollapsed && (
          <div className="p-2 border-b border-gray-200 dark:border-gray-700 space-y-2">
            <motion.button
              onClick={onCreateNote}
              className="w-full p-2 btn-gradient flex items-center justify-center"
              title="Create Note"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Plus className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={onToggleFavorite}
              className={`w-full p-2 rounded-lg flex items-center justify-center ${
                favoritesOnly
                  ? 'btn-gradient text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              title="Favorite"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart className={`w-5 h-5 ${favoritesOnly ? 'fill-current' : ''}`} />
            </motion.button>
          </div>
        )}

        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto p-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center ${isCollapsed ? 'justify-center' : ''} px-4 py-3 rounded-lg mb-1 ${
                  isActive
                    ? 'btn-gradient text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                title={isCollapsed ? item.label : ''}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Icon className="w-5 h-5" />
                {!isCollapsed && (
                  <span className="ml-3 text-sm font-medium">{item.label}</span>
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Dark Mode Toggle */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <motion.button
            onClick={handleToggleDarkMode}
            className={`w-full flex items-center ${isCollapsed ? 'justify-center' : ''} px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700`}
            title={isCollapsed ? (isDarkMode ? 'Light Mode' : 'Dark Mode') : ''}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
            {!isCollapsed && (
              <span className="ml-3 text-sm font-medium">
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </span>
            )}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
