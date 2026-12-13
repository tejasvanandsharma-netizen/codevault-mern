import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/snippets';

function App() {
  const [snippets, setSnippets] = useState([]);
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState('All');
  const [onlyFav, setOnlyFav] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    language: 'JavaScript',
    code: '',
    description: '',
    tags: '',
  });

  const fetchSnippets = async () => {
    try {
      const res = await axios.get(API_URL, {
        params: { search, language, favorite: onlyFav },
      });
      setSnippets(res.data.data);
    } catch (err) {
      setError('Failed to fetch snippets. Make sure backend is running on port 5000.');
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, [search, language, onlyFav]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim() || !form.code.trim()) {
      return setError('Title and Code are required!');
    }
    try {
      await axios.post(API_URL, form);
      setForm({ title: '', language: 'JavaScript', code: '', description: '', tags: '' });
      fetchSnippets();
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating snippet');
    }
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchSnippets();
  };

  const handleFavorite = async (id) => {
    await axios.patch(`${API_URL}/${id}/favorite`);
    fetchSnippets();
  };

  const handleCopy = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>CodeVault</h1>
          <p>Developer Snippet &amp; Bug-Fix Manager</p>
        </div>
        <div className="stats">
          <span>Total: <strong>{snippets.length}</strong></span>
          <span>Favorites: <strong>{snippets.filter(s => s.isFavorite).length}</strong></span>
        </div>
      </header>

      <form className="card form" onSubmit={handleSubmit}>
        <h2>Add New Snippet</h2>
        {error && <div className="error">{error}</div>}
        <div className="row">
          <input
            type="text"
            placeholder="Snippet Title (e.g. Express Async Error Handler)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <select
            value={form.language}
            onChange={(e) => setForm({ ...form, language: e.target.value })}
          >
            <option value="JavaScript">JavaScript</option>
            <option value="Python">Python</option>
            <option value="SQL">SQL</option>
            <option value="Bash">Bash</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <textarea
          rows="5"
          placeholder="Paste your code or terminal command here..."
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />
        <div className="row">
          <input
            type="text"
            placeholder="Short description / note (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            type="text"
            placeholder="Tags (comma separated: api, auth, mongo)"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />
        </div>
        <button type="submit" className="btn-primary">+ Save Snippet</button>
      </form>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title or tag..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="All">All Languages</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="SQL">SQL</option>
          <option value="Bash">Bash</option>
          <option value="Other">Other</option>
        </select>
        <label className="fav-toggle">
          <input
            type="checkbox"
            checked={onlyFav}
            onChange={(e) => setOnlyFav(e.target.checked)}
          />
          Favorites Only
        </label>
      </div>

      <div className="grid">
        {snippets.length === 0 ? (
          <p className="empty">No snippets found. Add your first snippet above!</p>
        ) : (
          snippets.map((item) => (
            <div key={item._id} className="card snippet-card">
              <div className="card-top">
                <div>
                  <span className="badge">{item.language}</span>
                  <h3>{item.title}</h3>
                </div>
                <div className="actions">
                  <button onClick={() => handleFavorite(item._id)} title="Favorite">
                    {item.isFavorite ? '★' : '☆'}
                  </button>
                  <button onClick={() => handleCopy(item._id, item.code)}>
                    {copiedId === item._id ? 'Copied!' : 'Copy'}
                  </button>
                  <button className="danger" onClick={() => handleDelete(item._id)}>
                    Delete
                  </button>
                </div>
              </div>
              {item.description && <p className="desc">{item.description}</p>}
              <pre><code>{item.code}</code></pre>
              <div className="tags">
                {item.tags.map((tag, i) => (
                  <span key={i} className="tag">#{tag}</span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
