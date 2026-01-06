import { useState, useEffect } from 'react';
import axios from 'axios';

function AllThreeFunc () {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', content: '' });
  const [editingId, setEditingId] = useState(null); // ✏️ ID of note being edited

  // Load notes on page load
  useEffect(() => {
    axios.get('http://localhost:5000/api/notes')
      .then((res) => setNotes(res.data))
      .catch((err) => console.error('Failed to fetch notes:', err));
  }, []);

  // Handle add or update
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;

    if (editingId) {
      // 🔁 UPDATE
      axios.put(`http://localhost:5000/api/notes/${editingId}`, form)
        .then((res) => {
          setNotes(notes.map(n => n._id === editingId ? res.data : n));
          setForm({ title: '', content: '' });
          setEditingId(null);
        });
    } else {
      // ➕ CREATE
      axios.post('http://localhost:5000/api/notes', form)
        .then((res) => {
          setNotes([...notes, res.data]);
          setForm({ title: '', content: '' });
        });
    }
  };

  // 🗑️ Delete note
  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/notes/${id}`)
      .then(() => {
        setNotes(notes.filter(note => note._id !== id));
      });
  };

  // ✏️ Edit note
  const handleEdit = (note) => {
    setForm({ title: note.title, content: note.content });
    setEditingId(note._id);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>📝 Notes App</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
        <button type="submit">{editingId ? "Update" : "Add Note"}</button>
        {editingId && (
          <button onClick={() => { setEditingId(null); setForm({ title: '', content: '' }); }} type="button">
            Cancel
          </button>
        )}
      </form>

      <ul>
        {notes.map((note) => (
          <li key={note._id}>
            <strong>{note.title}</strong>: {note.content}
            <button onClick={() => handleEdit(note)}>Edit</button>
            <button onClick={() => handleDelete(note._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AllThreeFunc;
