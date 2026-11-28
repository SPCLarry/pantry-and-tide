import React, { useState } from 'react';
import { Check, Plus, Trash2, ShoppingBag } from 'lucide-react';

export default function PantryChecklist({ items, onToggle, onAdd, onRemove, onClearChecked }) {
  const [newName, setNewName] = useState('');
  const [newAisle, setNewAisle] = useState('Canned Seafood');

  const grouped = items.reduce((acc, item) => {
    const aisle = item.aisle || 'Pantry';
    if (!acc[aisle]) acc[aisle] = [];
    acc[aisle].push(item);
    return acc;
  }, {});

  const checkedCount = items.filter((i) => i.checked).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAdd({ name: newName.trim(), aisle: newAisle });
    setNewName('');
  };

  return (
    <div style={{ padding: '0 20px 24px' }}>
      <div className="editorial-card" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3 className="font-display" style={{ margin: 0 }}>
            <ShoppingBag size={18} color="#B84A27" /> Walmart Restock List
          </h3>
          <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#4A6136' }}>
            {checkedCount}/{items.length} got
          </span>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            className="input-field"
            style={{ flex: '1 1 160px', marginBottom: 0 }}
            placeholder="Add item (e.g., Steel-cut oats, berries)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <select
            className="input-field"
            style={{ width: 'auto', marginBottom: 0 }}
            value={newAisle}
            onChange={(e) => setNewAisle(e.target.value)}
          >
            <option>Canned Seafood</option>
            <option>Spices &amp; Baking</option>
            <option>Canned Goods</option>
            <option>Nuts &amp; Snacks</option>
            <option>Produce</option>
            <option>Oils &amp; Vinegars</option>
            <option>Breakfast &amp; Grains</option>
          </select>
          <button
            type="submit"
            className="primary-btn"
            style={{ width: 'auto', padding: '10px 14px' }}
            aria-label="Add item"
          >
            <Plus size={18} />
          </button>
        </form>
      </div>

      {Object.keys(grouped).length === 0 ? (
        <div className="editorial-card" style={{ textAlign: 'center', padding: '32px 20px', color: '#4C5D68' }}>
          Your shopping list is empty. Open any recipe and tap <strong>Add Ingredients to Walmart List</strong>!
        </div>
      ) : (
        Object.entries(grouped).map(([aisle, aisleItems]) => (
          <div key={aisle} className="editorial-card" style={{ marginBottom: '14px' }}>
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#B84A27',
                marginBottom: '6px',
              }}
            >
              {aisle}
            </div>
            {aisleItems.map((item) => (
              <div
                key={item.id}
                className={`ingredient-item ${item.checked ? 'checked' : ''}`}
                onClick={() => onToggle(item.id)}
              >
                <div className={`check-circle ${item.checked ? 'checked' : ''}`}>
                  {item.checked && <Check size={14} strokeWidth={3} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="ingredient-name">{item.name}</div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(item.id);
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#4C5D68',
                    cursor: 'pointer',
                    padding: '4px',
                  }}
                  aria-label="Remove item"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        ))
      )}

      {checkedCount > 0 && (
        <button className="secondary-btn" onClick={onClearChecked}>
          Clear {checkedCount} Checked Item{checkedCount === 1 ? '' : 's'}
        </button>
      )}
    </div>
  );
}
