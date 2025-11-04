// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="max-w-4xl mx-auto text-center py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 hover:text-blue-600 ">Welcome to NoteTaker</h1>
      <p className="text-xl text-gray-600 mb-8 ">Organize your thoughts, ideas, and tasks in one place</p>
      <div className="space-x-4">
        <Link
          to="/notes"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
        >
          View All Notes
        </Link>
        <Link
          to="/notes/new"
          className="bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors inline-block"
        >
          Create New Note
        </Link>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <div className="text-blue-600 text-3xl mb-4">
            <i className="fas fa-edit"></i>
          </div>
          <h3 className="text-xl font-semibold mb-2 ">Easy to Use</h3>
          <p className="text-gray-600">Simple and intuitive interface for taking notes quickly and efficiently.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <div className="text-blue-600 text-3xl mb-4">
            <i className="fas fa-lock"></i>
          </div>
          <h3 className="text-xl font-semibold mb-2">Secure</h3>
          <p className="text-gray-600">Your notes are private and only visible to you.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <div className="text-blue-600 text-3xl mb-4">
            <i className="fas fa-mobile-alt"></i>
          </div>
          <h3 className="text-xl font-semibold mb-2">Access Anywhere</h3>
          <p className="text-gray-600">Access your notes from any device, anytime.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;