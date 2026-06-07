import React, { useEffect, useState, useCallback } from 'react';
import { getStores, submitRating, updateRating } from '../../api';
import StarRating from '../../components/StarRating';

const RatingModal = ({ store, onClose, onSaved }) => {
  const isEdit = !!store.userRating;
  const [rating, setRating] = useState(store.userRating || 0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    if (!rating) { setError('Please select a rating.'); return; }
    setLoading(true);
    try {
      if (isEdit) await updateRating(store.id, { rating });
      else await submitRating(store.id, { rating });
      onSaved();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save rating.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-title">{isEdit ? 'Update your rating' : 'Rate this store'}</div>
        <div style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 20 }}>
          {store.name}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <StarRating value={rating} onChange={setRating} size="lg" />
          {rating > 0 && (
            <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
              {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
            </span>
          )}
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={loading || !rating}>
            {loading ? 'Saving…' : isEdit ? 'Update' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
};

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStore, setSelectedStore] = useState(null);

  const fetchStores = useCallback(() => {
    setLoading(true);
    getStores({ search })
      .then((res) => setStores(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Stores</div>
        <div className="page-subtitle">Browse and rate stores on the platform</div>
      </div>

      <div className="toolbar">
        <div className="search-wrapper">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search by name or address…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading
        ? <div className="loading-center"><div className="spinner" /></div>
        : (
          <div className="store-grid">
            {stores.length === 0 && (
              <div className="empty-state">
                <div className="empty-state-icon">◎</div>
                <p>No stores found</p>
              </div>
            )}
            {stores.map((store) => (
              <div key={store.id} className="store-card">
                <div className="store-card-name">{store.name}</div>
                <div className="store-card-address">{store.address}</div>

                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 4 }}>Overall rating</div>
                  <StarRating value={store.averageRating} readOnly size="sm" />
                </div>

                {store.userRating && (
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 4 }}>Your rating</div>
                    <StarRating value={store.userRating} readOnly size="sm" />
                  </div>
                )}

                <div className="store-card-footer">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedStore(store)}
                  >
                    {store.userRating ? '✎ Edit rating' : '+ Rate store'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      }

      {selectedStore && (
        <RatingModal
          store={selectedStore}
          onClose={() => setSelectedStore(null)}
          onSaved={fetchStores}
        />
      )}
    </div>
  );
};

export default UserStores;
