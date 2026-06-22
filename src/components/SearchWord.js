import React, { useState } from 'react'
import axios from 'axios'

function SearchWord() {

     const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/words/search/${query}`);
      setResult(res.data);
      setNotFound(false);
    } catch (error) {
      setResult(null);
      setNotFound(true);
    }
  };

  return (
     <div className="container mt-4">
      <div className="card shadow p-4" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h4 className="fw-bold mb-4">🔍 Search Word</h4>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter German word..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button className="btn btn-dark" onClick={handleSearch}>
            Search
          </button>
        </div>

        {result && (
          <div className="alert alert-success">
            <strong>{result.article} {result.german}</strong> → {result.meaning}
            <br />
            <span className="badge bg-primary">{result.level}</span>
            {result.learned && <span className="badge bg-success ms-2">Learned ⭐</span>}
          </div>
        )}

        {notFound && (
          <div className="alert alert-danger">
            Word not found! ❌
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchWord
