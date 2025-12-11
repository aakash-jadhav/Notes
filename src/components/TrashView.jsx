import { useState, useEffect } from 'react';
import { Trash2, RotateCcw, X } from 'lucide-react';
import { getUserNotes, setUserNotes, getUserTags } from '../utils/storage';
import trashImage from '../assets/trash.png';
// Date formatting helper
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const TrashView = ({ userName }) => {
  const [deletedNotes, setDeletedNotes] = useState([]);
  const [tags, setTags] = useState([]);

  useEffect(() => {
    loadDeletedNotes();
    loadTags();
  }, [userName]);

  const loadDeletedNotes = () => {
    const allNotes = getUserNotes(userName);
    setDeletedNotes(allNotes.filter(note => note.deleted));
  };

  const loadTags = () => {
    const userTags = getUserTags(userName);
    setTags(userTags);
  };

  const handleRestoreNote = (noteId) => {
    const allNotes = getUserNotes(userName);
    const updatedNotes = allNotes.map(note =>
      note.id === noteId ? { ...note, deleted: false, deletedAt: null } : note
    );
    setUserNotes(userName, updatedNotes);
    loadDeletedNotes();
  };

  const handlePermanentDelete = (noteId) => {
    if (window.confirm('Are you sure you want to permanently delete this note? This action cannot be undone.')) {
      const allNotes = getUserNotes(userName);
      const updatedNotes = allNotes.filter(note => note.id !== noteId);
      setUserNotes(userName, updatedNotes);
      loadDeletedNotes();
    }
  };

  const handleEmptyTrash = () => {
    if (window.confirm('Are you sure you want to permanently delete all notes in trash? This action cannot be undone.')) {
      const allNotes = getUserNotes(userName);
      const updatedNotes = allNotes.filter(note => !note.deleted);
      setUserNotes(userName, updatedNotes);
      loadDeletedNotes();
    }
  };

  const getTagColor = (tagName) => {
    const tag = tags.find(t => t.name === tagName);
    return tag ? tag.color : '#E5E7EB';
  };

  // Function to determine if text should be dark or light based on background color
  const getTextColor = (backgroundColor) => {
    // Convert hex to RGB
    const hex = backgroundColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    // Return dark text for light backgrounds, light text for dark backgrounds
    return luminance > 0.5 ? '#1F2937' : '#FFFFFF';
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Trash
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Deleted notes are kept here for 30 days
            </p>
          </div>
          {deletedNotes.length > 0 && (
            <button
              onClick={handleEmptyTrash}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center gap-2 transition"
            >
              <Trash2 className="w-4 h-4" />
              <span>Empty Trash</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {deletedNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <p className="text-lg mb-2">Trash is empty</p>
            <p className="text-sm mb-8">Deleted notes will appear here</p>
            {/* Trash Image - Centered when empty */}
            <div className="flex justify-center">
              <img 
                src={trashImage} 
                alt="Trash" 
                className="max-w-full h-auto max-h-32 md:max-h-40 lg:max-h-48 object-contain"
              />
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deletedNotes.map((note) => {
                const tagColor = note.tags && note.tags.length > 0 ? getTagColor(note.tags[0]) : '#E5E7EB';
                return (
                  <div
                    key={note.id}
                    className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow opacity-75"
                    style={{ borderTop: `4px solid ${tagColor}` }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex-1">
                        {note.title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-3">
                      {note.content}
                    </p>
                    {note.tags && note.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {note.tags.map((tag, idx) => {
                          const tagBgColor = getTagColor(tag);
                          const tagTextColor = getTextColor(tagBgColor);
                          return (
                            <span
                              key={idx}
                              className="px-2 py-1 rounded-full text-xs font-medium"
                              style={{ 
                                backgroundColor: tagBgColor,
                                color: tagTextColor
                              }}
                            >
                              {tag}
                            </span>
                          );
                        })}
                      </div>
                    )}
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                      Deleted: {note.deletedAt ? formatDate(new Date(note.deletedAt)) : 'Unknown'}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                      <button
                        onClick={() => handleRestoreNote(note.id)}
                        className="flex items-center gap-2 px-3 py-1.5 btn-gradient rounded-lg text-sm"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Restore
                      </button>
                      <button
                        onClick={() => handlePermanentDelete(note.id)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition"
                      >
                        <X className="w-4 h-4" />
                        Delete Forever
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Trash Image - Below notes with padding */}
            <div className="flex justify-center pt-12 pb-4">
              <img 
                src={trashImage} 
                alt="Trash" 
                className="max-w-full h-auto max-h-32 md:max-h-40 lg:max-h-48 object-contain"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TrashView;

