import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Flashcard() {
  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [finished, setFinished] = useState(false);

const speakWord = (text) => {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = 0.8;
  window.speechSynthesis.speak(utterance);
};

const startListening = (pronoun) => {
  // ...
};
  useEffect(() => {
    axios.get('http://localhost:8080/api/words/flashcards')
      .then(res => setWords(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleDifficulty = async (difficulty) => {
    try {
      await axios.put(`http://localhost:8080/api/words/${words[currentIndex].id}/difficulty`, { difficulty });
    } catch (err) {
      console.log(err);
    }

    if (currentIndex + 1 >= words.length) {
      setFinished(true);
    } else {
      setCurrentIndex(prev => prev + 1);
      setFlipped(false);
    }
  };

  const handleRestart = () => {
    axios.get('http://localhost:8080/api/words/flashcards')
      .then(res => {
        setWords(res.data);
        setCurrentIndex(0);
        setFlipped(false);
        setFinished(false);
      });
  };

  if (finished) {
    return (
      <div className="dm-page" style={{ maxWidth: '520px' }}>
        <div className="dm-card" style={{ textAlign: 'center', padding: '48px 32px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
          <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>All Done!</h2>
          <p style={{ color: '#6b7280', marginBottom: '24px' }}>
            You reviewed all {words.length} words!
          </p>
          <button className="dm-btn dm-btn-dark" onClick={handleRestart}>
            Review Again 🔄
          </button>
        </div>
      </div>
    );
  }

  if (words.length === 0) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
      Loading flashcards...
    </div>
  );

  const word = words[currentIndex];

  return (
    <div className="dm-page" style={{ maxWidth: '520px' }}>
      <h2 className="dm-page-title">🎴 Flashcards</h2>

      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
        <span style={{ fontSize: '14px', color: '#6b7280' }}>
          Card {currentIndex + 1} of {words.length}
        </span>
        <span style={{ fontSize: '14px', color: '#6b7280' }}>
          {Math.round((currentIndex / words.length) * 100)}% done
        </span>
      </div>

      <div className="dm-progress-bar" style={{ marginBottom: '24px' }}>
        <div className="dm-progress-fill"
          style={{ width: `${(currentIndex / words.length) * 100}%` }}>
        </div>
      </div>

      {/* Flashcard */}
      <div
        onClick={() => setFlipped(!flipped)}
        style={{
          background: flipped ? '#1a1a1a' : 'white',
          border: `2px solid ${flipped ? '#1a1a1a' : '#e5e7eb'}`,
          borderRadius: '20px',
          padding: '48px 32px',
          textAlign: 'center',
          cursor: 'pointer',
          marginBottom: '24px',
          minHeight: '220px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
        }}>

        {!flipped ? (
          <>
            <span style={{
              background: '#1a1a1a',
              color: '#FFCE00',
              padding: '4px 12px',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: 700,
              marginBottom: '16px'
            }}>
              {word.article}
            </span>
            <h1 style={{ fontSize: '42px', fontWeight: 800, color: '#1a1a1a', marginBottom: '8px' }}>
              {word.german}
            </h1>
            <p style={{ color: '#9ca3af', fontSize: '14px' }}>
              Tap to reveal meaning 👆
            </p>
          </>
        ) : (
          <>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>💡</div>
            <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', marginBottom: '8px' }}>
              {word.meaning}
            </h2>
            <p style={{ color: '#9ca3af', fontSize: '14px' }}>
              {word.article} {word.german}
            </p>
          </>
        )}
      </div>

      {/* Flip hint */}
      {!flipped && (
        <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: '13px', marginBottom: '16px' }}>
          Click the card to see the answer
        </p>
      )}

      {/* Difficulty buttons — only show after flip */}
      {flipped && (
        <div>
          <p style={{ textAlign: 'center', fontWeight: 600, marginBottom: '12px', fontSize: '14px' }}>
            How well did you know this?
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => handleDifficulty('hard')}
              style={{
                flex: 1, padding: '14px', borderRadius: '12px', border: 'none',
                background: '#fee2e2', color: '#dc2626', fontWeight: 700,
                fontSize: '15px', cursor: 'pointer'
              }}>
              😰 Hard
            </button>
            <button
              onClick={() => handleDifficulty('medium')}
              style={{
                flex: 1, padding: '14px', borderRadius: '12px', border: 'none',
                background: '#fef9c3', color: '#854d0e', fontWeight: 700,
                fontSize: '15px', cursor: 'pointer'
              }}>
              🤔 Medium
            </button>
            <button
              onClick={() => handleDifficulty('easy')}
              style={{
                flex: 1, padding: '14px', borderRadius: '12px', border: 'none',
                background: '#dcfce7', color: '#16a34a', fontWeight: 700,
                fontSize: '15px', cursor: 'pointer'
              }}>
              😊 Easy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Flashcard;
