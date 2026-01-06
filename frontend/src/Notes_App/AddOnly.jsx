import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', content: '' });

  // Load notes from backend
  useEffect(() => {
    axios.get('http://localhost:5000/api/notes')
      .then((res) => setNotes(res.data))
      .catch((err) => console.error('Failed to fetch notes:', err));
  }, []);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;

    axios.post('http://localhost:5000/api/notes', form)
      .then((res) => {
        setNotes([...notes, res.data]);
        setForm({ title: '', content: '' }); // clear form
      })
      .catch((err) => console.error('Error adding note:', err));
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
        <button type="submit">Add Note</button>
      </form>

      <ul>
        {notes.map((note, i) => (
          <li key={i}>
            <strong>{note.title}</strong>: {note.content}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
