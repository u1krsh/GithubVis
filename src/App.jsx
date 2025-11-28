import React, { useState, useEffect } from 'react';
import Visualizer from './components/Visualizer';

function App() {
  const [username, setUsername] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const fetchData = async () => {
    if (!username) return;
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
      if (!response.ok) {
        throw new Error('User not found or API error');
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = `${username}-contributions-3d.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="App">
      <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>

      <h1>GitHub 3D</h1>
      <p>Enter a GitHub username to generate a 3D contribution city.</p>

      <div className="controls">
        <input
          type="text"
          placeholder="Username (e.g. torvalds)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && fetchData()}
        />
        <button onClick={fetchData} disabled={loading}>
          {loading ? 'Building...' : 'Generate'}
        </button>
        {data && (
          <button onClick={handleDownload} className="secondary">
            Download Image
          </button>
        )}
      </div>

      {error && <div style={{ color: '#ff6b6b', marginBottom: '1rem' }}>{error}</div>}

      {data && <Visualizer data={data} theme={theme} />}

      {!data && !loading && (
        <div style={{ marginTop: '4rem', opacity: 0.5 }}>
          <p>Waiting for input...</p>
        </div>
      )}
    </div>
  );
}

export default App;
