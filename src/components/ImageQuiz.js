import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UNSPLASH_KEY = process.env.REACT_APP_UNSPLASH_KEY;

function ImageQuiz() {
  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [image, setImage] = useState(null);
  const [selected, setSelected] = useState('');
  const [result, setResult] = useState('');
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  const articles = ['der', 'die', 'das'];

  const fetchWords = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/words/quiz/random');
      setWords(res.data);
      fetchImage(res.data[0].german);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchImage = async (word) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.unsplash.com/search/photos?query=${word}&per_page=1&client_id=${UNSPLASH_KEY}`
      );
      if (res.data.results.length > 0) {
        setImage(res.data.results[0].urls.regular);
      } else {
        setImage(null);
      }
    } catch (err) {
      setImage(null);
    }
    setLoading(false);
  };

  useEffect(() => { fetchWords(); }, []);

  const handleAnswer = (article) => {
    if (selected) return;
    setSelected(article);
    if (article.toLowerCase() === words[currentIndex].article.toLowerCase()) {
      setResult('correct');
      setScore(prev => prev + 1);
    } else {
      setResult('wrong');
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= words.length) {
      setFinished(true);
      return;
    }
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    setSelected('');
    setResult('');
    fetchImage(words[nextIndex].german);
  };

  const handleRestart = () => {
    setScore(0);
    setCurrentIndex(0);
    setSelected('');
    setResult('');
    setFinished(false);
    fetchWords();
  };

  if (finished) {
    const percent = Math.round((score / words.length) * 100);
    return (
      <div className="dm-page" style={{ maxWidth: '520px' }}>
        <div className="dm-card" style={{ textAlign: 'center', padding: '48px 32px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>
            {percent === 100 ? '🏆' : percent >= 50 ? '👍' : '💪'}
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
            Quiz Complete!
          </h2>
          <div style={{ background: '#f5f5f5', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
            <div style={{ fontSize: '48px', fontWeight: 800, color: percent >= 50 ? '#16a34a' : '#dc2626' }}>
              {score}/{words.length}
            </div>
            <div style={{ color: '#6b7280' }}>{percent}% correct</div>
          </div>
          <button className="dm-btn dm-btn-dark" onClick={handleRestart}>
            Play Again 🔄
          </button>
        </div>
      </div>
    );
  }

  if (words.length === 0) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
      Loading...
    </div>
  );

  const word = words[currentIndex];

  return (
    <div className="dm-page" style={{ maxWidth: '520px' }}>
      <h2 className="dm-page-title">🖼️ Image Quiz</h2>

      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
        <span style={{ fontSize: '14px', color: '#6b7280' }}>
          {currentIndex + 1} / {words.length}
        </span>
        <span style={{ background: '#1a1a1a', color: '#FFCE00', padding: '4px 12px', borderRadius: '100px', fontSize: '13px', fontWeight: 700 }}>
          Score: {score}
        </span>
      </div>

      <div className="dm-progress-bar" style={{ marginBottom: '20px' }}>
        <div className="dm-progress-fill" style={{ width: `${(currentIndex / words.length) * 100}%` }}></div>
      </div>

      {/* Image */}
      <div style={{
        borderRadius: '16px', overflow: 'hidden',
        marginBottom: '20px', height: '240px',
        background: '#f5f5f5', position: 'relative'
      }}>
        {loading ? (
          <div style={{
            height: '100%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: '#6b7280', fontSize: '14px'
          }}>
            Loading image...
          </div>
        ) : image ? (
          <img
            src={image}
            alt={word.german}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{
            height: '100%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '80px'
          }}>
            🖼️
          </div>
        )}
      </div>

      {/* Question */}
      <div className="dm-card" style={{ textAlign: 'center', marginBottom: '16px' }}>
        <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Which article is correct?
        </p>
        <h2 style={{ fontSize: '32px', fontWeight: 800 }}>
          ___ {word.german}
        </h2>
        <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '4px' }}>
          {word.meaning}
        </p>
      </div>

      {/* Options */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
        {articles.map(article => (
          <button
            key={article}
            className={`dm-quiz-option
              ${selected && article.toLowerCase() === word.article.toLowerCase() ? 'correct' : ''}
              ${selected === article && article.toLowerCase() !== word.article.toLowerCase() ? 'wrong' : ''}
            `}
            onClick={() => handleAnswer(article)}
            disabled={!!selected}
            style={{ flex: 1 }}>
            {article}
          </button>
        ))}
      </div>

      {/* Result */}
      {result === 'correct' && (
        <div style={{ background: '#dcfce7', color: '#16a34a', padding: '12px', borderRadius: '10px', fontWeight: 600, textAlign: 'center', marginBottom: '12px' }}>
          ✅ Richtig! — "{word.article} {word.german}"
        </div>
      )}
      {result === 'wrong' && (
        <div style={{ background: '#fee2e2', color: '#dc2626', padding: '12px', borderRadius: '10px', fontWeight: 600, textAlign: 'center', marginBottom: '12px' }}>
          ❌ Falsch! — Correct: "{word.article} {word.german}"
        </div>
      )}

      {selected && (
        <button className="dm-btn dm-btn-dark" style={{ width: '100%' }} onClick={handleNext}>
          {currentIndex + 1 >= words.length ? 'See Results 🏆' : 'Next →'}
        </button>
      )}
    </div>
  );
}

export default ImageQuiz;