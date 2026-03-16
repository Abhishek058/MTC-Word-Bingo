import React, { useState, useEffect } from 'react';

const WORD_POOL = [
  'React', 'Vite', 'JavaScript', 'HTML',
  'CSS', 'Next.js', 'Tailwind', 'Node.js',
  'API', 'Backend', 'Frontend', 'Database',
  'Server', 'Client', 'Performance', 'SEO',
  'Mobile', 'Responsive', 'UI/UX', 'Cloud',
  'Deploy', 'Vercel', 'Netlify', 'GitHub',
  'Git', 'CI/CD', 'Testing', 'Jest',
  'TypeScript', 'GraphQL', 'REST', 'JSON',
  'Token', 'Auth', 'Session', 'Hooks',
  'Components', 'State', 'Props', 'Context',
  'App', 'Web', 'Game', 'MTC',
  '🚀', '💻', '🤓', '🌐', 
  '📱', '🛠️', '🎨', '⚛️'
];

const CORRECT_WORDS = [
  'React', 'Vite', 'JavaScript', 'HTML',
  'CSS', 'Frontend', 'Mobile', 'Responsive',
  'Deploy', 'Vercel', 'GitHub', 'Components',
  'State', 'Hooks', 'Web', 'MTC',
  '🚀', '💻', '⚛️', '📱'
];

function App() {
  const [sid, setSid] = useState('');
  const [isLogged, setIsLogged] = useState(false);
  const [board, setBoard] = useState([]);
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const storedSid = localStorage.getItem('bingo_sid');
    if (storedSid) {
      handleExistingUser(storedSid);
    }
  }, []);

  const handleExistingUser = (currentSid) => {
    setSid(currentSid);
    setIsLogged(true);
    
    const storedBoard = JSON.parse(localStorage.getItem(`bingo_board_${currentSid}`));
    if (storedBoard) {
      setBoard(storedBoard);
    } else {
      generateBoard(currentSid);
    }

    const storedSelected = JSON.parse(localStorage.getItem(`bingo_selected_${currentSid}`));
    if (storedSelected) {
      setSelected(storedSelected);
    }

    const storedSubmitted = localStorage.getItem(`bingo_submitted_${currentSid}`);
    if (storedSubmitted === 'true') {
      setSubmitted(true);
      const storedScore = localStorage.getItem(`bingo_score_${currentSid}`);
      if (storedScore !== null) {
        setScore(parseInt(storedScore));
      }
    }
  };

  const generateBoard = (currentSid) => {
    const shuffled = [...WORD_POOL].sort(() => 0.5 - Math.random());
    const newBoard = shuffled.slice(0, 16);
    setBoard(newBoard);
    localStorage.setItem(`bingo_board_${currentSid}`, JSON.stringify(newBoard));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const inputSid = e.target.sid.value.trim();
    if (inputSid) {
      localStorage.setItem('bingo_sid', inputSid);
      handleExistingUser(inputSid);
    }
  };

  const toggleTile = (index) => {
    if (submitted) return;
    if (selected.includes(index)) return; // marked -> cannot unmark
    
    const newSelected = [...selected, index];
    setSelected(newSelected);
    localStorage.setItem(`bingo_selected_${sid}`, JSON.stringify(newSelected));
  };

  const handleSubmit = () => {
    setShowConfirm(true);
  };

  const confirmSubmit = () => {
    let currentScore = 0;
    selected.forEach(index => {
      const word = board[index];
      if (CORRECT_WORDS.includes(word)) {
        currentScore += 2;
      } else {
        currentScore -= 1;
      }
    });

    setScore(currentScore);
    setSubmitted(true);
    setShowConfirm(false);

    localStorage.setItem(`bingo_submitted_${sid}`, 'true');
    localStorage.setItem(`bingo_score_${sid}`, currentScore.toString());
  };

  const cancelSubmit = () => {
    setShowConfirm(false);
  };

  const resetUser = () => {
    // Hidden functionality to test, remove in prod or keep if required
    localStorage.clear();
    setSid('');
    setIsLogged(false);
    setSubmitted(false);
    setScore(null);
    setSelected([]);
    setBoard([]);
  };

  if (!isLogged) {
    return (
      <div className="app-container">
        <div className="header">
          <h1>MTC Word Bingo</h1>
        </div>
        <div className="login-container">
          <h2>Welcome</h2>
          <p>Please enter your Student/Staff ID (SID) to continue.</p>
          <form onSubmit={handleLogin} className="input-group">
            <input 
              type="text" 
              name="sid" 
              placeholder="Enter your SID" 
              required
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary">Start Playing</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>MTC Word Bingo</h1>
        <div className="sid-display">SID: {sid}</div>
      </div>

      <div className="board-container">
        {submitted ? (
           <div className="status-message">
              Board Locked - Already Submitted
           </div>
        ) : null}

        <div className="grid">
          {board.map((word, index) => (
            <div 
              key={index}
              className={`tile ${selected.includes(index) ? 'selected' : ''} ${submitted ? 'disabled' : ''}`}
              onClick={() => toggleTile(index)}
            >
              {word}
            </div>
          ))}
        </div>

        {!submitted && (
          <button className="btn btn-danger" onClick={handleSubmit}>
            SUBMIT BINGO
          </button>
        )}
      </div>

      {showConfirm && (
        <div className="overlay">
          <div className="modal">
            <h2>Are you sure?</h2>
            <p>Once submitted, you cannot change your board.</p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={cancelSubmit}>Cancel</button>
              <button className="btn btn-danger" onClick={confirmSubmit}>Yes, Submit</button>
            </div>
          </div>
        </div>
      )}

      {submitted && score !== null && (
        <div className="overlay" style={{ background: 'rgba(0,0,0,0.9)' }}>
          <div className="modal">
            <h2>Final Score</h2>
            <div className="score-display">{score}</div>
            <p>Thank you for playing MTC Word Bingo!</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
