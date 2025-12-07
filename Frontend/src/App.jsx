import './App.css';
import Navbar from './components/Navbar';
import Modal from './components/Modal';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '@clerk/clerk-react';

function App() {
  const [modalState, setModalState] = useState(false);
  const [notes, setNotes] = useState([]);
  const { user } = useUser();

  const fetchNotes = async () => {
    if (!user) return;
    try {
      const res = await axios.get('http://localhost:3000/getNotes', {
        params: { userID: user.id },
      });
      setNotes(res.data.notes || []);
    } catch (err) {
      console.error('Error fetching notes:', err);
    }
  };

  // fetch on mount / when user becomes available
  useEffect(() => {
    fetchNotes();
  }, [user]);

  // called after Modal saves a note
  const handleSaved = () => {
    fetchNotes();
  };

  return (
    <>
      <Navbar setModalState={setModalState} />
      {modalState && <Modal setModalState={setModalState} onSaved={handleSaved} />}
      <main className="p-4">
        {notes.length === 0 ? (
          <p>No notes yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {notes.map((n) => (
              <div key={n._id} className="border p-3 rounded-lg bg-white">
                <h3 className="font-semibold text-lg">{n.title}</h3>
                <p className="text-sm text-gray-700 mt-2">{n.description}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default App;