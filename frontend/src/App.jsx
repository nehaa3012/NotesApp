import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Notes from './pages/Notes';
import CreateNote from './pages/CreateNote';
import EditNote from './pages/EditNote';
import Note from './pages/Note';
import { Toaster } from 'react-hot-toast';
import Signup from './pages/Signup';
import SignIn from './pages/SignIn';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">NoteTaker</Link>
            <div className="space-x-4">
              <Link to="/" className="hover:bg-blue-700 px-3 py-2 rounded">Home</Link>
              <Link to="/notes" className="hover:bg-blue-700 px-3 py-2 rounded">My Notes</Link>
              <Link to="/signup" className="hover:bg-blue-700 px-3 py-2 rounded">Sign Up</Link>
              
              <Link to="/notes/new" className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100">+ New Note</Link>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/notes/new" element={<CreateNote />} />
            <Route path="/notes/:id" element={<Note />} />
            <Route path="/notes/:id/edit" element={<EditNote />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signin" element={<SignIn />} />
          </Routes>
        </main>

       
      </div>
      <Toaster />
    </Router>
  );
}

export default App;