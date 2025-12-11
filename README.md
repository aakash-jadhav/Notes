# Notes Web Application

A modern, responsive notes web application built with React, Vite, and Tailwind CSS.

## Features

- 🎨 **Beautiful UI** - Clean, modern interface with hexagon pattern design
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 📝 **Note Management** - Create, edit, and organize notes
- 🏷️ **Tag System** - Organize notes with custom tags and automatic pastel colors
- 🖼️ **Image Attachments** - Add images to your notes
- 🔍 **Search** - Search through notes by title, content, or tags
- 🗑️ **Trash** - Deleted notes are moved to trash for recovery
- 👤 **Multi-User** - Each user has their own separate notes and tags
- 💾 **LocalStorage** - All data is persisted in browser's local storage
- 📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **First Time Setup**: Enter your name on the welcome page
2. **Create Notes**: Click "Create Note" to add a new note
3. **Add Tags**: Create custom tags or use existing ones
4. **Attach Images**: Add images to your notes
5. **Search**: Use the search bar to find notes
6. **Dark Mode**: Toggle dark mode in Settings
7. **Switch User**: Logout or switch user from Settings

## Project Structure

```
src/
├── components/
│   ├── WelcomePage.jsx    # Welcome screen with user name input
│   ├── Sidebar.jsx        # Navigation sidebar
│   ├── NotesView.jsx      # Main notes display
│   ├── NoteModal.jsx      # Note creation/editing modal
│   ├── TagsView.jsx       # Tag management
│   ├── TrashView.jsx      # Deleted notes
│   └── SettingsView.jsx   # Settings page
├── utils/
│   ├── storage.js         # LocalStorage utilities
│   └── colors.js          # Color utilities for tags
├── App.jsx                # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## Data Storage

All data is stored in the browser's localStorage:
- User notes: `notes_{userName}`
- User tags: `tags_{userName}`
- Current user: `currentUser`
- Dark mode preference: `darkMode`

## License

MIT

