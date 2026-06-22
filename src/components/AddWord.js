import React, { useState } from 'react'
import axios from 'axios'

function AddWord() {

  const [article, setArticle] = useState('der');
  const [german, setGerman] = useState('');
  const [meaning, setMeaning] = useState('');
  const [level, setLevel] = useState('A1');
  const [message, setMessage] = useState('');

  const handleSubmit = async () => {
    if (!german || !meaning) {
      setMessage('Please fill all fields!');
      return;
    }
    try {
      await axios.post('http://localhost:8080/api/words', {
        article, german, meaning, level
      });
      setMessage('Word added successfully! ✅');
      setGerman('');
      setMeaning('');
    } catch (error) {
      setMessage('Error adding word! ❌');
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h4 className="mb-4 fw-bold">➕ Add New Word</h4>

        {message && <div className="alert alert-info">{message}</div>}

        <div className="mb-3">
          <label className="form-label fw-semibold">Article</label>
          <select className="form-select" value={article} onChange={e => setArticle(e.target.value)}>
            <option value="der">der</option>
            <option value="die">die</option>
            <option value="das">das</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">German Word</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. Hund"
            value={german}
            onChange={e => setGerman(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">English Meaning</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. Dog"
            value={meaning}
            onChange={e => setMeaning(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Level</label>
          <select className="form-select" value={level} onChange={e => setLevel(e.target.value)}>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
          </select>
        </div>

        <button className="btn btn-dark w-100" onClick={handleSubmit}>
          Add Word
        </button>
      </div>
    </div>
  )
}

export default AddWord;
