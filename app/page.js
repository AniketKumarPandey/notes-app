"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  // ✅ DEFINE fetchNotes BEFORE useEffect
  async function fetchNotes() {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  async function saveNote(e) {
    e.preventDefault();
    if (!title || !content) return;

    if (editingId) {
      await fetch(`/api/notes/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
    } else {
      await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
    }

    setTitle("");
    setContent("");
    setEditingId(null);
    fetchNotes();
  }

  async function deleteNote(id) {
    await fetch(`/api/notes/${id}`, { method: "DELETE" });
    fetchNotes();
  }

  function startEdit(note) {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note._id);
  }

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Notes App</h1>

      <form onSubmit={saveNote} className="mb-6">
        <input
          className="border w-full p-2 mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border w-full p-2 mb-2"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className="bg-black text-white px-4 py-2">
          {editingId ? "Update Note" : "Add Note"}
        </button>
      </form>

      {notes.length === 0 && (
        <p className="text-gray-500">No notes yet</p>
      )}

      {notes.map((note) => (
        <div key={note._id} className="border p-3 mb-3">
          <h2 className="font-semibold">{note.title}</h2>
          <p>{note.content}</p>

          <small className="text-gray-500">
            Created: {new Date(note.createdAt).toLocaleString()}
          </small>

          <div className="mt-2 flex gap-3">
            <button
              onClick={() => startEdit(note)}
              className="text-blue-600"
            >
              Edit
            </button>

            <button
              onClick={() => deleteNote(note._id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </main>
  );
}
