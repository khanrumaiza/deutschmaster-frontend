import React, { useEffect, useState } from 'react'
import axios from 'axios'
function WordList() {
  const [words, setWords] = useState([]);

  const fetchWords = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/words');
      setWords(res.data);
    } catch (error) {
      console.log('Error fetching words');
    }
  };

  useEffect(() => { fetchWords(); }, []);

  const deleteWord = async (id) => {
    await axios.delete(`http://localhost:8080/api/words/${id}`);
    fetchWords();
  };

  const markLearned = async (id) => {
    await axios.put(`http://localhost:8080/api/words/${id}/learned`);
    fetchWords();
  };

  const speakWord = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE'; // German language
    utterance.rate = 0.8;     // thoda slow — clear sunne ke liye
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="dm-page">
      <h2 className="dm-page-title">📚 Vocabulary List
        <span style={{ fontSize: '14px', fontWeight: 400, color: '#6b7280' }}>
          {words.length} words total
        </span>
      </h2>
      <div className="dm-card">
        <table className="dm-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Article</th>
              <th>German</th>
              <th>Meaning</th>
              <th>Level</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {words.map((word, index) => (
              <tr key={word.id}>
                <td style={{ color: '#9ca3af' }}>{index + 1}</td>
                <td><span className="badge-article">{word.article}</span></td>
                <td style={{ fontWeight: 600 }}>{word.german}</td>
                <td>{word.meaning}</td>
                <td><span className="badge-level">{word.level}</span></td>
                <td>
                  {word.learned
                    ? <span className="badge-learned">Learned ⭐</span>
                    : <span className="badge-not-learned">Not Learned</span>}
                </td>
                <td style={{ display: 'flex', gap: '6px' }}>
                  <button
                    className="dm-btn-icon"
                    onClick={() => speakWord(`${word.article} ${word.german}`)}
                    title="Listen"
                    style={{ background: '#dbeafe', color: '#1d4ed8' }}>
                    🔊
                  </button>
                  <button
                    className="dm-btn-icon dm-btn-success"
                    onClick={() => markLearned(word.id)}
                    disabled={word.learned}
                    title="Mark as Learned">⭐</button>
                  <button
                    className="dm-btn-icon dm-btn-danger"
                    onClick={() => deleteWord(word.id)}
                    title="Delete">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {words.length === 0 &&
          <p style={{ textAlign: 'center', color: '#9ca3af', padding: '40px' }}>
            No words yet. Add some words to get started!
          </p>}
      </div>
    </div>
  );
}

export default WordList;
