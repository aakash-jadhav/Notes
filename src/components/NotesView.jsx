import { useState, useEffect } from 'react';
import { Heart, FileText, Trash2 } from 'lucide-react';
import { getUserNotes, setUserNotes, getUserTags } from '../utils/storage';
import NoteModal from './NoteModal';
import newNoteImage from '../assets/new note.png';
import { motion } from 'framer-motion';
// Date formatting helper
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const NotesView = ({ userName, searchQuery = '', favoritesOnly = false, onToggleFavorite, shouldCreateNote }) => {
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const handleCreateNote = () => {
    setEditingNote(null);
    setShowNoteModal(true);
  };

  // Handle create note from sidebar
  useEffect(() => {
    if (shouldCreateNote) {
      handleCreateNote();
    }
  }, [shouldCreateNote]);

  useEffect(() => {
    loadNotes();
    loadTags();
  }, [userName]);

  useEffect(() => {
    filterNotes();
  }, [notes, searchQuery, favoritesOnly]);

  const loadNotes = () => {
    const userNotes = getUserNotes(userName);
    setNotes(userNotes.filter(note => !note.deleted));
  };

  const loadTags = () => {
    const userTags = getUserTags(userName);
    setTags(userTags);
  };

  const filterNotes = () => {
    let filtered = [...notes];

    if (searchQuery) {
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (note.tags && note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
      );
    }

    if (favoritesOnly) {
      filtered = filtered.filter(note => note.favorite);
    }

    setFilteredNotes(filtered);
  };

  const handleDeleteNote = (noteId) => {
    const updatedNotes = notes.map(note =>
      note.id === noteId ? { ...note, deleted: true, deletedAt: new Date().toISOString() } : note
    );
    setNotes(updatedNotes.filter(note => !note.deleted));
    setUserNotes(userName, updatedNotes);
  };

  const handleToggleFavorite = (e, noteId) => {
    e.stopPropagation();
    const updatedNotes = notes.map(note =>
      note.id === noteId ? { ...note, favorite: !note.favorite } : note
    );
    setNotes(updatedNotes);
    setUserNotes(userName, updatedNotes);
  };

  const handleNoteClick = (note) => {
    setEditingNote(note);
    setShowNoteModal(true);
  };

  const handleSaveNote = (noteData) => {
    const allNotes = getUserNotes(userName);
    let updatedNotes;

    if (editingNote) {
      updatedNotes = allNotes.map(note =>
        note.id === editingNote.id ? { ...note, ...noteData, updatedAt: new Date().toISOString() } : note
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        ...noteData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        favorite: false,
        deleted: false,
      };
      updatedNotes = [...allNotes, newNote];
    }

    setUserNotes(userName, updatedNotes);
    loadNotes();
    setShowNoteModal(false);
    setEditingNote(null);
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
      {/* Short Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {formatDate(new Date())}
        </div>
      </div>

      {/* Notes Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <FileText className="w-16 h-16 mb-4 opacity-50" />
            <p className="text-lg">No notes found</p>
            <p className="text-sm">Create your first note to get started</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {filteredNotes.map((note, index) => {
              const tagColor = note.tags && note.tags.length > 0 ? getTagColor(note.tags[0]) : '#E5E7EB';
              return (
                <motion.div
                  key={note.id}
                  onClick={() => handleNoteClick(note)}
                  className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-pointer border-2"
                  style={{ borderColor: tagColor }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <button
                      onClick={(e) => handleToggleFavorite(e, note.id)}
                      className="flex-shrink-0"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          note.favorite
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-400 hover:text-red-500'
                        } transition`}
                      />
                    </button>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex-1 text-center px-2">
                      {note.title}
                    </h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm('Are you sure you want to delete this note?')) {
                          handleDeleteNote(note.id);
                        }
                      }}
                      className="flex-shrink-0"
                    >
                      <Trash2 className="w-5 h-5 text-gray-400 hover:text-red-500 transition" />
                    </button>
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
                    {note.attachments && note.attachments.length > 0 && (
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {note.attachments.length} image(s)
                      </div>
                    )}
                </motion.div>
              );
            })}
            </div>
            {/* New Note Image */}
            <div className="flex justify-center pt-4">
              <img 
                src={newNoteImage} 
                alt="New Note" 
                className="max-w-full h-auto max-h-32 md:max-h-40 lg:max-h-48 object-contain"
              />
            </div>
          </>
        )}
      </div>

      <NoteModal
        note={editingNote}
        tags={tags}
        userName={userName}
        show={showNoteModal}
        onClose={() => {
          setShowNoteModal(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
      />
    </div>
  );
};

export default NotesView;
