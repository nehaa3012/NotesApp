import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import NoteCard from '../components/NoteCard';
import Spinner from '../components/Spinner';
import { getNotes, deleteAllNotes } from '../services/api';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleDeleteAll = async () => {
    if (window.confirm('Are you sure you want to delete all notes? This action cannot be undone.')) {
      try {
        await deleteAllNotes();
        setNotes([]);
      } catch (error) {
        console.error('Error deleting notes:', error);
      }
    }
  };

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const data = await getNotes();
        setNotes(data.notes);
      } 
      catch (error) 
      {
        console.log(error);
      } 
      finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  return (

    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Notes</h1>
        <Link
          to="/notes/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          + New Note
        </Link>
        <button
          onClick={handleDeleteAll}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
        >
          Delete All Notes
        </button>
      </div>

      

      {notes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">You don't have any notes yet.</p>
          <Link
            to="/notes/new"
            className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Create your first note
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} />
          ))}
        </div>
      )}
    </div>  
  );
};

export default Notes;