import React, { useState } from 'react';
import { StickyNote, Plus, Trash2, Pin } from 'lucide-react';
import { useNotesStore } from '../../store/useNotesStore';

export const NotesView: React.FC = () => {
  const { notes, scratchpad, setScratchpad, addNote, deleteNote, togglePin } = useNotesStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;
    addNote(title, content);
    setTitle('');
    setContent('');
  };

  const sortedNotes = [...notes].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  return (
    <div className="pb-28 space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <StickyNote className="w-6 h-6 text-[#C9F48A]" />
          Brain Dump & Notes
        </h2>
        <p className="text-xs text-[#A8B3C7] mt-1">
          Capture quick thoughts, daily reflections & scratchpad ideas
        </p>
      </div>

      {/* Quick Scratchpad */}
      <div className="p-4 rounded-2xl bg-[#232D42] border border-white/10 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#C9F48A]">Daily Scratchpad (Auto-saved)</span>
          <span className="text-[11px] text-[#A8B3C7]">{scratchpad.length} chars</span>
        </div>
        <textarea
          value={scratchpad}
          onChange={(e) => setScratchpad(e.target.value)}
          rows={3}
          placeholder="Jot down anything on your mind right now..."
          className="w-full bg-black/20 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#C9F48A]/50 resize-none"
        />
      </div>

      {/* Add Note Form */}
      <form onSubmit={handleAdd} className="p-4 rounded-2xl bg-[#232D42] border border-white/10 space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title..."
          className="w-full bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#C9F48A]/50"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={2}
          placeholder="Write your note..."
          className="w-full bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#C9F48A]/50 resize-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C9F48A] text-[#1B2435] text-xs font-extrabold hover:brightness-105 transition"
        >
          <Plus className="w-4 h-4" /> Save Note
        </button>
      </form>

      {/* Notes Grid */}
      {sortedNotes.length === 0 ? (
        <div className="text-center py-10 text-sm text-[#A8B3C7]">
          No saved notes yet. Add your first note above!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sortedNotes.map((note) => (
            <div
              key={note.id}
              className={`p-4 rounded-2xl border transition-all ${
                note.pinned
                  ? 'bg-[#28354E] border-[#C9F48A]/40'
                  : 'bg-[#232D42] border-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-white">{note.title}</h3>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => togglePin(note.id)}
                    className={`p-1.5 rounded-lg transition ${
                      note.pinned ? 'text-[#C9F48A] bg-white/10' : 'text-[#A8B3C7] hover:text-white'
                    }`}
                    title="Pin note"
                  >
                    <Pin className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteNote(note.id)}
                    className="p-1.5 rounded-lg text-[#A8B3C7] hover:text-rose-400 transition"
                    title="Delete note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              {note.content && (
                <p className="text-xs text-[#A8B3C7] mt-2 whitespace-pre-wrap leading-relaxed">
                  {note.content}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
