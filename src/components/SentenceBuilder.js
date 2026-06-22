import React, { useState, useEffect } from 'react'
import axios from 'axios';

function SentenceBuilder() {
    const [sentence, setSentence] = useState(null);
    const [mode, setMode] = useState('click'); // 'click', 'drag', 'blank'
    const [arranged, setArranged] = useState([]);
    const [remaining, setRemaining] = useState([]);
    const [blankAnswer, setBlankAnswer] = useState('');
    const [result, setResult] = useState('');
    const [dragOver, setDragOver] = useState(false);
    const [dragWord, setDragWord] = useState(null);

    const fetchSentence = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/sentences/random');
            setSentence(res.data);
            const words = res.data.wordsShuffled.split(',');
            setRemaining(words);
            setArranged([]);
            setBlankAnswer('');
            setResult('');
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => { fetchSentence(); }, []);

    // ── CLICK MODE ──
    const handleWordClick = (word, index) => {
        setArranged(prev => [...prev, word]);
        setRemaining(prev => prev.filter((_, i) => i !== index));
    };

    const handleArrangedClick = (word, index) => {
        setRemaining(prev => [...prev, word]);
        setArranged(prev => prev.filter((_, i) => i !== index));
    };

    // ── DRAG MODE ──
    const handleDragStart = (word) => setDragWord(word);

    const handleDrop = () => {
        if (dragWord) {
            setArranged(prev => [...prev, dragWord]);
            setRemaining(prev => prev.filter(w => w !== dragWord));
            setDragWord(null);
            setDragOver(false);
        }
    };

    const handleDropBack = () => {
        if (dragWord) {
            setRemaining(prev => [...prev, dragWord]);
            setArranged(prev => prev.filter(w => w !== dragWord));
            setDragWord(null);
        }
    };

    // ── CHECK ANSWERS ──
    const checkClick = () => {
        const userSentence = arranged.join(' ');
        if (userSentence === sentence.germanSentence) {
            setResult('correct');
        } else {
            setResult('wrong');
        }
    };

    const checkBlank = () => {
        if (blankAnswer.toLowerCase().trim() === sentence.blankAnswer.toLowerCase()) {
            setResult('correct');
        } else {
            setResult('wrong');
        }
    };

    const speakSentence = (text) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'de-DE';
        utterance.rate = 0.8;
        window.speechSynthesis.speak(utterance);
    };

    if (!sentence) return (
        <div style={{ textAlign: 'center', padding: '80px', color: '#6b7280' }}>
            Loading...
        </div>
    );

    return (
        <div className="dm-page" style={{ maxWidth: '620px' }}>
            <h2 className="dm-page-title">✍️ Sentence Builder</h2>

            {/* Mode Selector */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                {['click', 'drag', 'blank'].map(m => (
                    <button
                        key={m}
                        onClick={() => { setMode(m); fetchSentence(); }}
                        style={{
                            flex: 1, padding: '10px', borderRadius: '10px',
                            border: '2px solid',
                            borderColor: mode === m ? '#cc0000' : '#e5e7eb',
                            background: mode === m ? '#cc0000' : 'white',
                            color: mode === m ? 'white' : '#6b7280',
                            fontWeight: 700, cursor: 'pointer', fontSize: '13px'
                        }}>
                        {m === 'click' && '👆 Click'}
                        {m === 'drag' && '🖱️ Drag'}
                        {m === 'blank' && '✏️ Fill Blank'}
                    </button>
                ))}
            </div>

            {/* Translation */}
            <div className="dm-card" style={{ marginBottom: '16px', background: '#1a1a1a', color: 'white' }}>
                <p style={{ color: '#9ca3af', fontSize: '12px', marginBottom: '4px' }}>TRANSLATE THIS:</p>
                <h3 style={{ color: '#FFCE00', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>
                    "{sentence.englishTranslation}"
                </h3>
                <button
                    onClick={() => speakSentence(sentence.germanSentence)}
                    style={{
                        background: 'transparent', border: '1px solid #333',
                        borderRadius: '6px', padding: '4px 10px',
                        color: '#9ca3af', cursor: 'pointer', fontSize: '12px'
                    }}>
                    🔊 Hear answer
                </button>
            </div>

            {/* ── CLICK MODE ── */}
            {mode === 'click' && (
                <>
                    {/* Answer area */}
                    <div style={{
                        minHeight: '60px', background: '#f9fafb',
                        border: '2px dashed #e5e7eb', borderRadius: '12px',
                        padding: '12px', display: 'flex', flexWrap: 'wrap',
                        gap: '8px', marginBottom: '12px', alignItems: 'center'
                    }}>
                        {arranged.length === 0 && (
                            <p style={{ color: '#9ca3af', fontSize: '14px' }}>Click words below to arrange...</p>
                        )}
                        {arranged.map((word, i) => (
                            <button key={i} onClick={() => handleArrangedClick(word, i)}
                                style={{
                                    padding: '8px 14px', borderRadius: '8px', border: 'none',
                                    background: '#1a1a1a', color: '#FFCE00',
                                    fontWeight: 700, cursor: 'pointer', fontSize: '15px'
                                }}>
                                {word}
                            </button>
                        ))}
                    </div>

                    {/* Word bank */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                        {remaining.map((word, i) => (
                            <button key={i} onClick={() => handleWordClick(word, i)}
                                style={{
                                    padding: '8px 14px', borderRadius: '8px',
                                    border: '2px solid #e5e7eb', background: 'white',
                                    fontWeight: 600, cursor: 'pointer', fontSize: '15px',
                                    color: '#1a1a1a'
                                }}>
                                {word}
                            </button>
                        ))}
                    </div>

                    {!result && arranged.length > 0 && (
                        <button className="dm-btn dm-btn-primary" style={{ width: '100%' }} onClick={checkClick}>
                            Check ✓
                        </button>
                    )}
                </>
            )}

            {/* ── DRAG MODE ── */}
            {mode === 'drag' && (
                <>
                    {/* Drop zone */}
                    <div
                        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={handleDrop}
                        style={{
                            minHeight: '70px', background: dragOver ? '#dbeafe' : '#f9fafb',
                            border: `2px dashed ${dragOver ? '#1d4ed8' : '#e5e7eb'}`,
                            borderRadius: '12px', padding: '12px',
                            display: 'flex', flexWrap: 'wrap',
                            gap: '8px', marginBottom: '12px', alignItems: 'center',
                            transition: 'all 0.2s'
                        }}>
                        {arranged.length === 0 && (
                            <p style={{ color: '#9ca3af', fontSize: '14px' }}>Drag words here...</p>
                        )}
                        {arranged.map((word, i) => (
                            <span key={i}
                                draggable
                                onDragStart={() => handleDragStart(word)}
                                onDrop={e => { e.stopPropagation(); handleDropBack(); }}
                                style={{
                                    padding: '8px 14px', borderRadius: '8px',
                                    background: '#1a1a1a', color: '#FFCE00',
                                    fontWeight: 700, cursor: 'grab', fontSize: '15px'
                                }}>
                                {word}
                            </span>
                        ))}
                    </div>

                    {/* Word bank */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                        {remaining.map((word, i) => (
                            <span key={i}
                                draggable
                                onDragStart={() => handleDragStart(word)}
                                style={{
                                    padding: '8px 14px', borderRadius: '8px',
                                    border: '2px solid #e5e7eb', background: 'white',
                                    fontWeight: 600, cursor: 'grab', fontSize: '15px',
                                    color: '#1a1a1a', display: 'inline-block'
                                }}>
                                {word}
                            </span>
                        ))}
                    </div>

                    {!result && arranged.length > 0 && (
                        <button className="dm-btn dm-btn-primary" style={{ width: '100%' }} onClick={checkClick}>
                            Check ✓
                        </button>
                    )}
                </>
            )}

            {/* ── BLANK MODE ── */}
            {mode === 'blank' && (
                <>
                    <div className="dm-card" style={{ marginBottom: '16px' }}>
                        <p style={{ fontWeight: 600, marginBottom: '12px', fontSize: '15px' }}>
                            Fill in the missing word:
                        </p>
                        <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '16px', color: '#1a1a1a' }}>
                            {(() => {
                                const parts = sentence.blankSentence.split('_');
                                const filtered = parts.filter(p => p !== '');
                                return filtered.map((part, i, arr) => (
                                    <span key={i}>
                                        {part}
                                        {i < arr.length - 1 && (
                                            <input
                                                className="dm-input"
                                                style={{
                                                    width: '120px',
                                                    display: 'inline-block',
                                                    margin: '0 8px',
                                                    textAlign: 'center',
                                                    fontWeight: 700
                                                }}
                                                value={blankAnswer}
                                                onChange={e => setBlankAnswer(e.target.value)}
                                                placeholder="..."
                                            />
                                        )}
                                    </span>
                                ));
                            })()}
                        </h3>
                    </div>

                    {!result && (
                        <button className="dm-btn dm-btn-primary" style={{ width: '100%' }} onClick={checkBlank}>
                            Check ✓
                        </button>
                    )}
                </>
            )}

            {/* Result */}
            {result === 'correct' && (
                <div style={{
                    background: '#dcfce7', color: '#16a34a', padding: '16px',
                    borderRadius: '12px', textAlign: 'center', fontWeight: 700,
                    fontSize: '16px', marginTop: '16px'
                }}>
                    ✅ Richtig! — "{sentence.germanSentence}"
                    <br />
                    <button className="dm-btn dm-btn-dark" style={{ marginTop: '12px' }} onClick={fetchSentence}>
                        Next Sentence →
                    </button>
                </div>
            )}

            {result === 'wrong' && (
                <div style={{
                    background: '#fee2e2', color: '#dc2626', padding: '16px',
                    borderRadius: '12px', textAlign: 'center', fontWeight: 700,
                    fontSize: '16px', marginTop: '16px'
                }}>
                    ❌ Falsch! Correct: "{sentence.germanSentence}"
                    <br />
                    <button className="dm-btn dm-btn-dark" style={{ marginTop: '12px' }} onClick={fetchSentence}>
                        Try Next →
                    </button>
                </div>
            )}
        </div>
    );
}

export default SentenceBuilder;
