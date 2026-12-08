import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  pinned?: boolean;
  createdAt: string;
  updatedAt: string;
}

interface NotesState {
  notes: NoteItem[];
  scratchpad: string;
  setScratchpad: (text: string) => void;
  addNote: (title: string, content: string) => void;
  deleteNote: (id: string) => void;
  togglePin: (id: string) => void;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({
      notes: [],
      scratchpad: '',
      setScratchpad: (text) => set({ scratchpad: text }),
      addNote: (title, content) =>
        set((state) => ({
          notes: [
            {
              id: 'note-' + Date.now(),
              title: title.trim() || 'Untitled Note',
              content: content.trim(),
              pinned: false,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            ...state.notes,
          ],
        })),
      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((n) => n.id !== id),
        })),
      togglePin: (id) =>
        set((state) => ({
          notes: state.notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
        })),
    }),
    { name: 'tempo-notes-storage' }
  )
);
