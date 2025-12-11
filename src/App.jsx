import { useState, useEffect } from 'react';
import WelcomePage from './components/WelcomePage';
import Sidebar from './components/Sidebar';
import NotesView from './components/NotesView';
import TagsView from './components/TagsView';
import TrashView from './components/TrashView';
import SettingsView from './components/SettingsView';
import { getCurrentUser, getDarkMode } from './utils/storage';

function App() {
  const [userName, setUserName] = useState(null);
  const [currentView, setCurrentView] = useState('notes');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [shouldCreateNote, setShouldCreateNote] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUserName(currentUser);
    }

    // Set dark mode
    const darkMode = getDarkMode();
    setIsDarkMode(darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const handleUserSet = (name) => {
    setUserName(name);
    setCurrentView('notes');
  };

  const handleLogout = () => {
    setUserName(null);
    setCurrentView('notes');
  };

  const handleThemeChange = (darkMode) => {
    setIsDarkMode(darkMode);
  };

  const handleToggleFavorite = () => {
    setFavoritesOnly(!favoritesOnly);
  };

  const handleCreateNote = () => {
    setCurrentView('notes');
    setShouldCreateNote(true);
    setTimeout(() => setShouldCreateNote(false), 100);
  };

  if (!userName) {
    return <WelcomePage onUserSet={handleUserSet} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'notes':
        return (
          <NotesView 
            userName={userName} 
            searchQuery={searchQuery}
            favoritesOnly={favoritesOnly}
            onToggleFavorite={handleToggleFavorite}
            shouldCreateNote={shouldCreateNote}
          />
        );
      case 'tags':
        return <TagsView userName={userName} />;
      case 'trash':
        return <TrashView userName={userName} />;
      case 'settings':
        return (
          <SettingsView
            userName={userName}
            onLogout={handleLogout}
            onThemeChange={handleThemeChange}
          />
        );
      default:
        return (
          <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {currentView.charAt(0).toUpperCase() + currentView.slice(1)}
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                This feature is coming soon
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        userName={userName}
        onToggleFavorite={handleToggleFavorite}
        favoritesOnly={favoritesOnly}
        onCreateNote={handleCreateNote}
        onThemeChange={handleThemeChange}
      />
      <div className="flex-1 lg:ml-0 overflow-hidden">
        {renderView()}
      </div>
    </div>
  );
}

export default App;
