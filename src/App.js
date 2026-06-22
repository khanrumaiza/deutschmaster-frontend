import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import WordList from './components/WordList';
import AddWord from './components/AddWord';
import SearchWord from './components/SearchWord';
import Quiz from './components/Quiz';
import Progress from './components/Progress';
import Flashcard from './components/Flashcard';
import VerbTrainer from './components/VerbTrainer';
import SentenceBuilder from './components/SentenceBuilder';
import Login from './components/Login';
import Register from './components/Register';
import ImageQuiz from './components/ImageQuiz';

function App() {
  const [page, setPage] = useState('list');
  const [user, setUser] = useState(null);
  const [authPage, setAuthPage] = useState('login');

  useEffect(() => {
    const savedUser = localStorage.getItem('username');
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    setUser(null);
    setAuthPage('login');
  };

  // Show login/register if not logged in
  if (!user) {
    if (authPage === 'login') {
      return <Login onLogin={handleLogin} switchToRegister={() => setAuthPage('register')} />;
    } else {
      return <Register onRegister={handleLogin} switchToLogin={() => setAuthPage('login')} />;
    }
  }

  return (
    <div>
      <Navbar setPage={setPage} currentPage={page} user={user} onLogout={handleLogout} />
      <div className="dm-hero">
        <h1>Learn German <span>Vocabulary</span></h1>
        <p>Master der, die, das — one word at a time 🇩🇪</p>
      </div>
      <div style={{ display: page === 'list' ? 'block' : 'none' }}><WordList /></div>
      <div style={{ display: page === 'add' ? 'block' : 'none' }}><AddWord /></div>
      <div style={{ display: page === 'search' ? 'block' : 'none' }}><SearchWord /></div>
      <div style={{ display: page === 'quiz' ? 'block' : 'none' }}><Quiz /></div>
      <div style={{ display: page === 'progress' ? 'block' : 'none' }}><Progress /></div>
      <div style={{ display: page === 'flashcard' ? 'block' : 'none' }}><Flashcard /></div>
      <div style={{ display: page === 'verb' ? 'block' : 'none' }}><VerbTrainer /></div>
      <div style={{ display: page === 'sentence' ? 'block' : 'none' }}><SentenceBuilder /></div>
      <div style={{ display: page === 'imagequiz' ? 'block' : 'none' }}><ImageQuiz /></div>
    </div>
  );
}

export default App;