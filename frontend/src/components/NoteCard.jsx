import React from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

const NoteCard = ({ note }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{note.title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-3">{note.content}</p>
      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>{format(new Date(note.updatedAt), 'MMM d, yyyy')}</span>
        <div className="space-x-2">
          <Link
            to={`/notes/${note._id}`}
            className="text-blue-600 hover:text-blue-800"
          >
            View
          </Link>
          <Link
            to={`/notes/${note._id}/edit`}
            className="text-green-600 hover:text-green-800"
          >
            Edit
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;