import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Quiz() {
  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState('');
  const [result, setResult] = useState('');
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const speakWord = (text) => {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = 0.8;
  window.speechSynthesis.speak(utterance);
};

  const articles = ['der', 'die', 'das'];

  const fetchQuizWords = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/words/quiz/random');
      setWords(res.data);
      setCurrentIndex(0);
      setSelected('');
      setResult('');
      setScore(0);
      setFinished(false);
    } catch (error) {
      console.log('Error');
    }
  };

  useEffect(() => { fetchQuizWords(); }, []);

  const handleAnswer = (article) => {
    if (selected) return;
    setSelected(article);
    if (article === words[currentIndex].article) {
      setResult('correct');
      setScore(prev => prev + 1);
    } else {
      setResult('wrong');
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= words.length) { setFinished(true); return; }
    setCurrentIndex(prev => prev + 1);
    setSelected('');
    setResult('');
  };

  if (finished) {
    const percent = Math.round((score / words.length) * 100);
    return (
      <div className="dm-quiz-container">
        <div className="dm-card" style={{ textAlign: 'center', padding: '48px 32px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>
            {percent === 100 ? '🏆' : percent >= 50 ? '👍' : '💪'}
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Quiz Complete!</h2>
          <p style={{ color: '#6b7280', marginBottom: '24px' }}>Here's how you did</p>
          <div style={{ background: '#f5f5f5', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
            <div style={{ fontSize: '48px', fontWeight: 800, color: percent >= 50 ? '#16a34a' : '#dc2626' }}>
              {score}/{words.length}
            </div>
            <div style={{ fontSize: '16px', color: '#6b7280' }}>{percent}% correct</div>
          </div>
          {percent === 100 && <p style={{ color: '#16a34a', fontWeight: 600, marginBottom: '16px' }}>Perfect Score! Ausgezeichnet! 🌟</p>}
          {percent >= 50 && percent < 100 && <p style={{ color: '#1d4ed8', fontWeight: 600, marginBottom: '16px' }}>Good Job! Gut gemacht! 👏</p>}
          {percent < 50 && <p style={{ color: '#dc2626', fontWeight: 600, marginBottom: '16px' }}>Keep Practicing! Weiter üben! 💪</p>}
          <button className="dm-btn dm-btn-dark" onClick={fetchQuizWords}>Play Again 🔄</button>
        </div>
      </div>
    );
  }

  if (words.length === 0) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
      Loading quiz...
    </div>
  );

  const word = words[currentIndex];
  if (!word) return <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>Loading Quiz...</div>;

  return (
    <div className="dm-quiz-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: 500 }}>
          Question {currentIndex + 1} of {words.length}
        </span>
        <span style={{ background: '#1a1a1a', color: '#FFCE00', padding: '4px 12px', borderRadius: '100px', fontSize: '13px', fontWeight: 700 }}>
          Score: {score}
        </span>
      </div>

      {/* Progress */}
      <div className="dm-progress-bar">
        <div className="dm-progress-fill" style={{ width: `${(currentIndex / words.length) * 100}%` }}></div>
      </div>

      {/* Card */}
      <div className="dm-card" style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '13px', color: '#6b7280', fontWeight: 500, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Which article is correct?
        </p>
        <h2 style={{ fontSize: '42px', fontWeight: 800, marginBottom: '8px', letterSpacing: '-1px' }}>
          {word.german}
          <button
            onClick={() => speakWord(word.german)}
            style={{
              marginLeft: '12px',
              background: '#dbeafe',
              border: 'none',
              borderRadius: '8px',
              padding: '6px 10px',
              cursor: 'pointer',
              fontSize: '18px'
            }}>
            🔊
          </button>
        </h2>
        <p style={{ color: '#6b7280', fontSize: '16px', marginBottom: '32px' }}>
          {word.meaning}
        </p>

        {/* Options */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '24px' }}>
          {articles.map(article => (
            <button
              key={article}
              className={`dm-quiz-option 
                ${selected && article === word.article ? 'correct' : ''}
                ${selected === article && article !== word.article ? 'wrong' : ''}
              `}
              onClick={() => handleAnswer(article)}
              disabled={!!selected}>
              {article}
            </button>
          ))}
        </div>

        {/* Result */}
        {result === 'correct' && (
          <div style={{ background: '#dcfce7', color: '#16a34a', padding: '12px', borderRadius: '10px', fontWeight: 600, marginBottom: '16px' }}>
            ✅ Richtig! — "{word.article} {word.german}" is correct!
          </div>
        )}
        {result === 'wrong' && (
          <div style={{ background: '#fee2e2', color: '#dc2626', padding: '12px', borderRadius: '10px', fontWeight: 600, marginBottom: '16px' }}>
            ❌ Falsch! — Correct answer is "{word.article} {word.german}"
          </div>
        )}

        {selected && (
          <button className="dm-btn dm-btn-dark" style={{ width: '100%' }} onClick={handleNext}>
            {currentIndex + 1 >= words.length ? 'See Results 🏆' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;

