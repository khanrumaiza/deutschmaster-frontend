import React, { useState, useEffect } from 'react';
import axios from 'axios';

function VerbTrainer() {
  const [verb, setVerb] = useState(null);
  const [answers, setAnswers] = useState({ ich: '', du: '', er: '', wir: '', ihr: '', sie: '' });
  const [result, setResult] = useState(null);
  const [checked, setChecked] = useState(false);

  const fetchVerb = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/verbs/random');
      setVerb(res.data);
      setAnswers({ ich: '', du: '', er: '', wir: '', ihr: '', sie: '' });
      setResult(null);
      setChecked(false);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => { fetchVerb(); }, []);

  const handleChange = (pronoun, value) => {
    setAnswers(prev => ({ ...prev, [pronoun]: value }));
  };

  const checkAnswers = () => {
    const results = {
      ich: answers.ich.toLowerCase().trim() === verb.ich.toLowerCase(),
      du: answers.du.toLowerCase().trim() === verb.du.toLowerCase(),
      er: answers.er.toLowerCase().trim() === verb.er.toLowerCase(),
      wir: answers.wir.toLowerCase().trim() === verb.wir.toLowerCase(),
      ihr: answers.ihr.toLowerCase().trim() === verb.ihr.toLowerCase(),
      sie: answers.sie.toLowerCase().trim() === verb.sie.toLowerCase(),
    };
    setResult(results);
    setChecked(true);
  };

  const speakWord = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const startListening = (pronoun) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition not supported!');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'de-DE';
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase().trim();
      setAnswers(prev => ({ ...prev, [pronoun]: transcript }));
    };
    recognition.onerror = (event) => {
      console.log('Speech error:', event.error);
    };
    recognition.start();
  };

  const getScore = () => {
    if (!result) return 0;
    return Object.values(result).filter(Boolean).length;
  };

  if (!verb) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
      Loading verb trainer...
    </div>
  );

  const pronouns = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];

  return (
    <div className="dm-page" style={{ maxWidth: '560px' }}>
      <h2 className="dm-page-title">🔤 Verb Trainer</h2>

      {/* Verb Header */}
      <div className="dm-card" style={{ textAlign: 'center', marginBottom: '20px', background: '#1a1a1a', color: 'white' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#FFCE00', marginBottom: '4px' }}>
          {verb.infinitive}
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '15px', marginBottom: '12px' }}>{verb.meaning}</p>
        <button
          onClick={() => speakWord(verb.infinitive)}
          style={{
            background: '#dbeafe', border: 'none', borderRadius: '8px',
            padding: '6px 14px', cursor: 'pointer', fontSize: '14px',
            color: '#1d4ed8', fontWeight: 600
          }}>
          🔊 Listen
        </button>
      </div>

      {/* Conjugation Table */}
      <div className="dm-card" style={{ marginBottom: '20px' }}>
        <p style={{ fontWeight: 600, marginBottom: '16px', fontSize: '15px' }}>
          Fill in the conjugations:
        </p>

        {pronouns.map(pronoun => (
          <div key={pronoun} style={{
            display: 'flex', alignItems: 'center',
            gap: '12px', marginBottom: '12px'
          }}>
            <span style={{ width: '40px', fontWeight: 700, fontSize: '15px', color: '#1a1a1a' }}>
              {pronoun}
            </span>

            <input
              className="dm-input"
              placeholder={`${verb.infinitive} → ${pronoun} ...`}
              value={answers[pronoun]}
              onChange={e => handleChange(pronoun, e.target.value)}
              disabled={checked}
              style={{
                flex: 1,
                borderColor: checked ? result[pronoun] ? '#16a34a' : '#dc2626' : '#e5e7eb',
                background: checked ? result[pronoun] ? '#dcfce7' : '#fee2e2' : 'white'
              }}
            />

            {!checked && (
              <button
                onClick={() => startListening(pronoun)}
                style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  border: 'none', background: '#fee2e2', color: '#dc2626',
                  cursor: 'pointer', fontSize: '16px'
                }}
                title="Speak">
                🎤
              </button>
            )}

            {checked && (
              <span style={{ fontSize: '20px', width: '28px' }}>
                {result[pronoun] ? '✅' : '❌'}
              </span>
            )}

            {checked && !result[pronoun] && (
              <span style={{ fontSize: '13px', color: '#16a34a', fontWeight: 600, minWidth: '60px' }}>
                → {verb[pronoun]}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Score */}
      {checked && (
        <div className="dm-card" style={{
          textAlign: 'center', marginBottom: '20px',
          background: getScore() === 6 ? '#dcfce7' : getScore() >= 3 ? '#dbeafe' : '#fee2e2'
        }}>
          <h3 style={{
            fontSize: '24px', fontWeight: 700,
            color: getScore() === 6 ? '#16a34a' : getScore() >= 3 ? '#1d4ed8' : '#dc2626'
          }}>
            {getScore()}/6 correct
          </h3>
          <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>
            {getScore() === 6 && 'Perfekt! Ausgezeichnet! 🏆'}
            {getScore() >= 3 && getScore() < 6 && 'Gut gemacht! Keep practicing! 👍'}
            {getScore() < 3 && 'Weiter üben! You can do it! 💪'}
          </p>
        </div>
      )}

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '12px' }}>
        {!checked ? (
          <button className="dm-btn dm-btn-primary" style={{ flex: 1 }} onClick={checkAnswers}>
            Check Answers ✓
          </button>
        ) : (
          <button className="dm-btn dm-btn-dark" style={{ flex: 1 }} onClick={fetchVerb}>
            Next Verb →
          </button>
        )}
      </div>
    </div>
  );
}

export default VerbTrainer;