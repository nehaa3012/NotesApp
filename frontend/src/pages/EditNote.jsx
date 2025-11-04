// src/pages/EditNote.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, updateNote } from '../services/api';
import NoteForm from '../components/NoteForm';

const EditNote = () => {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const data = await getNote(id);
        setNote(data.note);
      } catch (error) {
        console.log(error);
        navigate('/notes');
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id, navigate]);

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!note) {
    return null;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Note</h1>
      <NoteForm note={note} isEditing={true} />
    </div>
  );
};

export default EditNote;