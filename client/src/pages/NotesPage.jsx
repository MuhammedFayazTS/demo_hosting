import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingNote, setEditingNote] = useState(null); // holds note being edited
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const phone = localStorage.getItem('phone');

  // Fetch all notes when the page loads
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await api.get('/notes');
      setNotes(res.data);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create a new note
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await api.post('/notes', { title, content });
      setNotes([res.data, ...notes]); // add to top of list
      setTitle('');
      setContent('');
    } catch (err) {
      console.error('Failed to create note:', err);
    }
  };

  // Start editing a note — fill form with existing values
  const startEdit = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
  };

  // Save the edited note
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await api.put(`/notes/${editingNote._id}`, { title, content });
      // Replace the old note in the list with the updated one
      setNotes(notes.map((n) => (n._id === editingNote._id ? res.data : n)));
      setEditingNote(null);
      setTitle('');
      setContent('');
    } catch (err) {
      console.error('Failed to update note:', err);
    }
  };

  // Delete a note
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) {
      console.error('Failed to delete note:', err);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingNote(null);
    setTitle('');
    setContent('');
  };

  // Logout — clear localStorage and go back to login
  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>📝 My Notes</h1>
        <div style={styles.headerRight}>
          <span style={styles.phone}>📱 {phone}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </div>

      {/* Create / Edit Form */}
      <form onSubmit={editingNote ? handleUpdate : handleCreate} style={styles.form}>
        <h2 style={styles.formTitle}>{editingNote ? '✏️ Edit Note' : '➕ New Note'}</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <textarea
          placeholder="Content (optional)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          style={{ ...styles.input, resize: 'vertical' }}
        />
        <div style={styles.formButtons}>
          <button type="submit" style={styles.saveBtn}>
            {editingNote ? 'Update Note' : 'Add Note'}
          </button>
          {editingNote && (
            <button type="button" onClick={cancelEdit} style={styles.cancelBtn}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Notes List */}
      <div style={styles.notesList}>
        {loading && <p>Loading notes...</p>}
        {!loading && notes.length === 0 && (
          <p style={styles.empty}>No notes yet. Create your first one above!</p>
        )}
        {notes.map((note) => (
          <div key={note._id} style={styles.noteCard}>
            <div style={styles.noteContent}>
              <h3 style={styles.noteTitle}>{note.title}</h3>
              {note.content && <p style={styles.noteBody}>{note.content}</p>}
              <p style={styles.noteDate}>
                {new Date(note.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div style={styles.noteActions}>
              <button onClick={() => startEdit(note)} style={styles.editBtn}>Edit</button>
              <button onClick={() => handleDelete(note._id)} style={styles.deleteBtn}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '700px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  title: { margin: 0, fontSize: '26px' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  phone: { color: '#555', fontSize: '14px' },
  logoutBtn: { padding: '6px 14px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  form: { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)', marginBottom: '24px' },
  formTitle: { margin: '0 0 16px', fontSize: '18px' },
  input: { width: '100%', padding: '10px', fontSize: '15px', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box', marginBottom: '10px', outline: 'none' },
  formButtons: { display: 'flex', gap: '10px' },
  saveBtn: { padding: '10px 20px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '15px' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6b7280', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '15px' },
  notesList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  empty: { color: '#999', textAlign: 'center', marginTop: '40px' },
  noteCard: { backgroundColor: '#fff', padding: '16px', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  noteContent: { flex: 1 },
  noteTitle: { margin: '0 0 6px', fontSize: '17px' },
  noteBody: { margin: '0 0 6px', color: '#555', fontSize: '14px' },
  noteDate: { margin: 0, color: '#aaa', fontSize: '12px' },
  noteActions: { display: 'flex', gap: '8px', marginLeft: '12px' },
  editBtn: { padding: '6px 12px', backgroundColor: '#f59e0b', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  deleteBtn: { padding: '6px 12px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
};

export default NotesPage;
