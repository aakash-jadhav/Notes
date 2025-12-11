import { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, X, Tag } from 'lucide-react';
import { getUserTags, setUserTags, getUserNotes } from '../utils/storage';
import { getRandomPastelColor } from '../utils/colors';
import tagsImage from '../assets/tags.png';
import { motion, AnimatePresence } from 'framer-motion';

const TagsView = ({ userName }) => {
  const [tags, setTags] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingTag, setEditingTag] = useState(null);
  const [tagName, setTagName] = useState('');

  useEffect(() => {
    loadTags();
  }, [userName]);

  const loadTags = () => {
    const userTags = getUserTags(userName);
    setTags(userTags);
  };

  const getNoteCount = (tagName) => {
    const notes = getUserNotes(userName);
    return notes.filter(note => 
      !note.deleted && note.tags && note.tags.includes(tagName)
    ).length;
  };

  const handleCreateTag = () => {
    if (tagName.trim()) {
      const existingTags = getUserTags(userName);
      if (!existingTags.find(t => t.name.toLowerCase() === tagName.trim().toLowerCase())) {
        const newTag = {
          name: tagName.trim(),
          color: getRandomPastelColor(),
        };
        setUserTags(userName, [...existingTags, newTag]);
        loadTags();
        setTagName('');
        setShowCreateModal(false);
      } else {
        alert('Tag with this name already exists');
      }
    }
  };

  const handleEditTag = (tag) => {
    setEditingTag(tag);
    setTagName(tag.name);
    setShowCreateModal(true);
  };

  const handleUpdateTag = () => {
    if (tagName.trim() && editingTag) {
      const existingTags = getUserTags(userName);
      const updatedTags = existingTags.map(tag =>
        tag.name === editingTag.name
          ? { ...tag, name: tagName.trim() }
          : tag
      );
      setUserTags(userName, updatedTags);
      loadTags();
      setTagName('');
      setEditingTag(null);
      setShowCreateModal(false);
    }
  };

  const handleDeleteTag = (tagName) => {
    if (window.confirm(`Are you sure you want to delete the tag "${tagName}"?`)) {
      const existingTags = getUserTags(userName);
      const updatedTags = existingTags.filter(tag => tag.name !== tagName);
      setUserTags(userName, updatedTags);
      loadTags();
    }
  };

  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Tags Management
            </h1>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:flex-initial">
              <input
                type="text"
                placeholder="Search tags"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
            <motion.button
              onClick={() => {
                setEditingTag(null);
                setTagName('');
                setShowCreateModal(true);
              }}
              className="btn-gradient px-4 py-2 rounded-lg flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden md:inline">Create New Tag</span>
            </motion.button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {filteredTags.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <Tag className="w-16 h-16 mb-4 opacity-50" />
            <p className="text-lg">No tags found</p>
            <p className="text-sm">Create your first tag to get started</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-4">
            {filteredTags.map((tag, index) => {
              const noteCount = getNoteCount(tag.name);
              return (
                <motion.div
                  key={tag.name}
                  className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl font-bold"
                        style={{ backgroundColor: tag.color }}
                      >
                        {tag.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditTag(tag)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                        >
                          <Edit className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        </button>
                        <button
                          onClick={() => handleDeleteTag(tag.name)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4 text-red-500 dark:text-red-400" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {tag.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {noteCount} {noteCount === 1 ? 'note' : 'notes'}
                    </p>
                </motion.div>
              );
            })}
            </div>
            {/* Tags Image */}
            <div className="flex justify-center pt-4">
              <img 
                src={tagsImage} 
                alt="Tags" 
                className="max-w-full h-auto max-h-32 md:max-h-40 lg:max-h-48 object-contain"
              />
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setShowCreateModal(false);
              setEditingTag(null);
              setTagName('');
            }}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {editingTag ? 'Edit Tag' : 'Create New Tag'}
              </h2>
              <motion.button
                onClick={() => {
                  setShowCreateModal(false);
                  setEditingTag(null);
                  setTagName('');
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </motion.button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tag Name
                </label>
                <input
                  type="text"
                  value={tagName}
                  onChange={(e) => setTagName(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      editingTag ? handleUpdateTag() : handleCreateTag();
                    }
                  }}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter tag name"
                  autoFocus
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    setEditingTag(null);
                    setTagName('');
                  }}
                  className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <motion.button
                  onClick={editingTag ? handleUpdateTag : handleCreateTag}
                  className="px-6 py-2 btn-gradient rounded-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {editingTag ? 'Update' : 'Create'}
                </motion.button>
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TagsView;

