import React, { useState } from 'react';
import { X, Plus, Copy, Check } from 'lucide-react';

export default function AddRecipeModal({ onClose, onSaveRecipe }) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [tag, setTag] = useState('Personal');
  const [story, setStory] = useState('');
  const [ingredientsText, setIngredientsText] = useState('1 tin Atlantic Mackerel in EVOO\n1 cup Steel-Cut Oats (cooked)\n1/2 cup Fresh Blueberries');
  const [stepsText, setStepsText] = useState('Prepare base and warm gently.\nPlate fish alongside oats and finish with herbs.');
  const [copiedJson, setCopiedJson] = useState(false);

  const buildRecipeObj = () => {
    const ingredients = ingredientsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => ({
        name: line,
        amount: 1,
        unit: '×',
        aisle: 'Pantry',
      }));

    const steps = stepsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, i) => ({
        title: `Step ${i + 1}`,
        durationSeconds: 0,
        body: line,
      }));

    return {
      id: `custom-${Date.now()}`,
      title: title.trim() || 'Untitled Healthy Bowl',
      subtitle: subtitle.trim() || 'Personal Recipe',
      tag: tag.trim() || 'Personal',
      accent: '#132A3A',
      heroImage: './images/mackerel-hero.jpg',
      prepMinutes: 5,
      cookMinutes: 0,
      defaultServings: 1,
      defaultFish: null,
      supportsFishSwap: false,
      supportsWalmartSwap: false,
      costPerServing: 2.5,
      scoutComparePrice: 7.5,
      story: story.trim() || 'Added directly in Pantry & Tide.',
      flavorProfile: { umami: 85, tang: 75, herbal: 80, crunch: 75, richness: 80, value: 95 },
      ingredients,
      steps,
    };
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSaveRecipe(buildRecipeObj());
    onClose();
  };

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(JSON.stringify(buildRecipeObj(), null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h2 className="font-display" style={{ margin: 0, fontSize: '1.35rem' }}>
            Add Personal Recipe
          </h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSave}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700 }}>Recipe Name</label>
          <input
            className="input-field"
            required
            placeholder="e.g., Steel-Cut Oats & Berry Power Bowl"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label style={{ fontSize: '0.78rem', fontWeight: 700 }}>Subtitle / Nutrition Note</label>
          <input
            className="input-field"
            placeholder="e.g., High Fiber · Breakfast Pairing"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />

          <label style={{ fontSize: '0.78rem', fontWeight: 700 }}>Category Tag</label>
          <input
            className="input-field"
            placeholder="Breakfast / Seafood / Seasoning"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          />

          <label style={{ fontSize: '0.78rem', fontWeight: 700 }}>Short Note / Story</label>
          <textarea
            className="input-field"
            rows={2}
            placeholder="Why you love this meal..."
            value={story}
            onChange={(e) => setStory(e.target.value)}
          />

          <label style={{ fontSize: '0.78rem', fontWeight: 700 }}>Ingredients (one per line)</label>
          <textarea
            className="input-field"
            rows={4}
            value={ingredientsText}
            onChange={(e) => setIngredientsText(e.target.value)}
          />

          <label style={{ fontSize: '0.78rem', fontWeight: 700 }}>Steps (one per line)</label>
          <textarea
            className="input-field"
            rows={3}
            value={stepsText}
            onChange={(e) => setStepsText(e.target.value)}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
            <button type="submit" className="primary-btn">
              <Plus size={18} /> Save to This Phone
            </button>
            <button type="button" className="secondary-btn" onClick={handleCopyJson}>
              {copiedJson ? <Check size={16} color="#4A6136" /> : <Copy size={16} />}
              {copiedJson ? 'Copied Recipe JSON for GitHub!' : 'Copy JSON (to commit to GitHub)'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
