import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Progress() {
  const [stats, setStats] = useState({ total: 0, learned: 0, remaining: 0 });

  useEffect(() => {
    axios.get('http://localhost:8080/api/words/progress')
      .then(res => setStats(res.data))
      .catch(err => console.log(err));
  }, []);

  const percent = stats.total === 0 ? 0 : Math.round((stats.learned / stats.total) * 100);

  return (
    <div className="dm-page">
      <h2 className="dm-page-title">📊 My Progress</h2>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>

        <div className="dm-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '40px', fontWeight: 800, color: '#1a1a1a' }}>{stats.total}</div>
          <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>Total Words</div>
          <div style={{ fontSize: '24px', marginTop: '8px' }}>📚</div>
        </div>

        <div className="dm-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '40px', fontWeight: 800, color: '#16a34a' }}>{stats.learned}</div>
          <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>Learned</div>
          <div style={{ fontSize: '24px', marginTop: '8px' }}>⭐</div>
        </div>

        <div className="dm-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '40px', fontWeight: 800, color: '#cc0000' }}>{stats.remaining}</div>
          <div style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>Remaining</div>
          <div style={{ fontSize: '24px', marginTop: '8px' }}>🎯</div>
        </div>

      </div>

      {/* Progress Bar */}
      <div className="dm-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontWeight: 600, fontSize: '15px' }}>Overall Progress</span>
          <span style={{ fontWeight: 700, color: '#cc0000', fontSize: '15px' }}>{percent}%</span>
        </div>

        <div className="dm-progress-bar" style={{ height: '12px' }}>
          <div className="dm-progress-fill" style={{ width: `${percent}%` }}></div>
        </div>

        <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '10px' }}>
          {stats.learned} out of {stats.total} words learned
        </p>

        {/* Motivational message */}
        <div style={{ marginTop: '16px', padding: '14px', borderRadius: '10px',
          background: percent === 100 ? '#dcfce7' : percent >= 50 ? '#dbeafe' : '#fef9c3' }}>
          <p style={{ fontWeight: 600, margin: 0,
            color: percent === 100 ? '#16a34a' : percent >= 50 ? '#1d4ed8' : '#854d0e' }}>
            {percent === 100 && '🏆 Perfect! Du bist ein Meister! (You are a master!)'}
            {percent >= 50 && percent < 100 && '👍 Gut gemacht! Keep going, you are halfway there!'}
            {percent < 50 && percent > 0 && '💪 Weiter so! Keep practicing, you can do it!'}
            {percent === 0 && '🚀 Lets go! Add words and start learning!'}
          </p>
        </div>
      </div>

    </div>
  );
}

export default Progress;
