import { useState, useEffect } from 'react';
import './App.css';

const API_BASE = 'http://localhost:5000/api/search';

function App() {
  const [searches, setSearches] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [name, setName] = useState('');
  const [product, setProduct] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchSearches = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/get`);
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const data = await res.json();
      if (!Array.isArray(data)) {
        console.error('Non-array data:', data);
        throw new Error('Invalid data format from server');
      }
      setSearches(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    setError('');
    try {
      const url = searchQuery ? `${API_BASE}/search?q=${encodeURIComponent(searchQuery)}` : `${API_BASE}/get`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const data = await res.json();
      if (!Array.isArray(data)) {
        console.error('Non-array data:', data);
        throw new Error('Invalid data format');
      }
      setSearches(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${API_BASE}/${editingId}` : `${API_BASE}/add`;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, product }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setName('');
      setProduct('');
      if (editingId) setEditingId(null);
      fetchSearches();
    } catch (err) {
      console.error(err);
      setError(err.message || (editingId ? 'Update failed' : 'Add failed'));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setName(item.name);
    setProduct(item.product);
    setEditingId(item._id);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this item?')) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      fetchSearches();
    } catch (err) {
      console.error(err);
      setError(err.message || 'Delete failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSearches();
  }, []);

  return (
    <div className="App">
      <h1>Particle Search Manager</h1>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {editingId ? 'Update' : 'Add'}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setName(''); setProduct(''); }} disabled={loading}>
            Cancel
          </button>
        )}
      </form>

      <div className="search-section">
        <input
          placeholder="Search by name or product..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          // onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        {/* <button onClick={handleSearch} disabled={loading}>Search</button> */}
        <button onClick={() => { setSearchQuery(''); fetchSearches(); }} disabled={loading}>Show All</button>
      </div>

      {loading && <p>Loading...</p>}
      {!loading && Array.isArray(searches) && (
        <ul className="list">
          {searches.length === 0 ? (
            <li>No items found</li>
          ) : (
            searches.map((item) => (
              <li key={item._id} className="item">
                <div>
                  <strong>{item.name}</strong> - <span>{item.product}</span>
                </div>
                <div className="actions">
                  <button onClick={() => handleEdit(item)} disabled={loading}>Edit</button>
                  <button onClick={() => handleDelete(item._id)} disabled={loading}>Delete</button>
                </div>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

export default App;

