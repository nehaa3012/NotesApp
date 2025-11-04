// src/pages/CreateNote.jsx
import React from 'react';
import NoteForm from '../components/NoteForm';

const CreateNote = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Create New Note</h1>
      <NoteForm />
    </div>
  );
};

export default CreateNote;