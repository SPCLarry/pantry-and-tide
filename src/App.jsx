import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  ShoppingBag,
  Activity,
  Plus,
  Clock,
  Sparkles,
  CloudDownload,
} from 'lucide-react';
import recipeData from './data/recipes.json';
import RecipeDetail from './components/RecipeDetail';
import PantryChecklist from './components/PantryChecklist';
import OmegaLabView from './components/OmegaLabView';
import AddRecipeModal from './components/AddRecipeModal';
import SyncModal from './components/SyncModal';

const DEFAULT_SHOPPING_LIST = [
  { id: 's1', name: 'King Oscar Atlantic Mackerel in EVOO (4.25 oz)', aisle: 'Canned Seafood', checked: false },
  { id: 's2', name: 'Genova Yellowfin Tuna in Olive Oil (5 oz, for 1:1 copy)', aisle: 'Canned Seafood', checked: false },
  { id: 's3', name: 'Chickpeas (15 oz can, or Crunchy Roasted Chickpeas)', aisle: 'Canned Goods', checked: false },
  { id: 's4', name: 'Shelled Pumpkin Seeds / Pepitas', aisle: 'Nuts & Snacks', checked: false },
  { id: 's5', name: 'White Sesame Seeds', aisle: 'Spices & Baking', checked: false },
  { id: 's6', name: 'Dried Thyme, Dried Oregano & Ground Coriander', aisle: 'Spices & Baking', checked: false },
  { id: 's7', name: 'Dried Lemon Peel + Citric Acid (or Sumac)', aisle: 'Spices & Baking', checked: false },
  { id: 's8', name: 'Fresh Lemons (for zest & bright finish)', aisle: 'Produce', checked: false },
];

const getTodayKey = () => new Date().toISOString().slice(0, 10);

export default function App() {
  const [activeTab, setActiveTab] = useState('recipes');
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);

  const [customRecipes, setCustomRecipes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pt_custom_recipes') || '[]');
    } catch {
      return [];
    }
  });

  const [shoppingItems, setShoppingItems] = useState(() => {
    try {
      const saved = localStorage.getItem('pt_shopping_list');
      return saved ? JSON.parse(saved) : DEFAULT_SHOPPING_LIST;
    } catch {
      return DEFAULT_SHOPPING_LIST;
    }
  });

  const [loggedOmega, setLoggedOmega] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('pt_omega_log') || '{}');
      return saved.date === getTodayKey() ? saved.grams || 0 : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    localStorage.setItem('pt_custom_recipes', JSON.stringify(customRecipes));
  }, [customRecipes]);

  useEffect(() => {
    localStorage.setItem('pt_shopping_list', JSON.stringify(shoppingItems));
  }, [shoppingItems]);

  useEffect(() => {
    localStorage.setItem(
      'pt_omega_log',
      JSON.stringify({ date: getTodayKey(), grams: loggedOmega })
    );
  }, [loggedOmega]);

  const allRecipes = [...recipeData.recipes, ...customRecipes];
  const selectedRecipe = allRecipes.find((r) => r.id === selectedRecipeId);
  const dailyGoal = recipeData.appMeta.dailyOmega3GoalGrams;
  const omegaPct = Math.min(100, Math.round((loggedOmega / dailyGoal) * 100));

  const addIngredientsToShoppingList = (newItems) => {
    setShoppingItems((prev) => {
      const existingNames = new Set(prev.map((p) => p.name.toLowerCase()));
      const additions = newItems
        .filter((i) => !existingNames.has(i.name.toLowerCase()))
        .map((i, idx) => ({
          id: `item-${Date.now()}-${idx}`,
          name: i.name,
          aisle: i.aisle || 'Pantry',
          checked: false,
        }));
      return [...additions, ...prev];
    });
  };

  if (selectedRecipe) {
    return (
      <div className="app-shell">
        <RecipeDetail
          recipe={selectedRecipe}
          fishProfiles={recipeData.fishProfiles}
          dailyOmegaGoal={dailyGoal}
          onBack={() => setSelectedRecipeId(null)}
          onAddIngredientsToShoppingList={addIngredientsToShoppingList}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      {/* Top Editorial Header */}
      <header className="top-header">
        <div className="brand-lockup">
          <div className="brand-emblem">
            <img src="./icons/app-icon-512.png" alt="Pantry & Tide emblem" />
          </div>
          <div>
            <div className="brand-sub">Personal Culinary Journal</div>
            <h1 className="brand-title font-display">Pantry &amp; Tide</h1>
          </div>
        </div>
        <button
          className="icon-btn"
          onClick={() => setShowSyncModal(true)}
          title="Android Install & Auto-Update Info"
        >
          <CloudDownload size={19} />
        </button>
      </header>

      {/* Daily Omega-3 Progress Banner */}
      <div className="omega-banner" onClick={() => setActiveTab('omega')} style={{ cursor: 'pointer' }}>
        <div className="omega-banner-top">
          <span className="omega-label">Daily Omega-3 Target</span>
          <span className="omega-stat font-mono">
            {loggedOmega.toFixed(1)}g / {dailyGoal.toFixed(1)}g
          </span>
        </div>
        <div className="omega-bar-track">
          <div className="omega-bar-fill" style={{ width: `${omegaPct}%` }} />
        </div>
        <p className="omega-sub">
          {loggedOmega >= dailyGoal
            ? 'Goal crushed! One tin of Atlantic Mackerel or Herring locks in your daily EPA + DHA.'
            : 'Tap to log your morning mackerel or herring alongside steel-cut oats.'}
        </p>
      </div>

      {/* Active Tab Content */}
      {activeTab === 'recipes' && (
        <>
          <div className="section-head">
            <h2 className="font-display">Scout Za&apos;atar Atelier</h2>
            <span className="section-pill">{allRecipes.length} Recipes</span>
          </div>

          <div className="recipe-grid">
            {allRecipes.map((recipe) => {
              const savedDollars = Math.max(
                0,
                (recipe.scoutComparePrice || 7.5) - recipe.costPerServing
              );
              return (
                <button
                  key={recipe.id}
                  className="recipe-card"
                  onClick={() => setSelectedRecipeId(recipe.id)}
                >
                  <div className="recipe-card-media">
                    <img src={recipe.heroImage} alt={recipe.title} loading="lazy" />
                    <span
                      className="recipe-card-badge"
                      style={{ background: recipe.accent }}
                    >
                      {recipe.tag}
                    </span>
                    <span className="recipe-card-savings font-mono">
                      ~${recipe.costPerServing.toFixed(2)}/ea · Save ${savedDollars.toFixed(2)}
                    </span>
                  </div>
                  <div className="recipe-card-body">
                    <h3 className="recipe-card-title font-display">{recipe.title}</h3>
                    <p className="recipe-card-sub">{recipe.subtitle}</p>
                    <div className="recipe-meta-row">
                      <span className="meta-chip">
                        <Clock size={13} color="#B84A27" />
                        {recipe.prepMinutes + recipe.cookMinutes} min
                      </span>
                      {recipe.supportsFishSwap && (
                        <span className="meta-chip">
                          <Sparkles size={13} color="#4A6136" />
                          Mackerel / Herring / Tuna
                        </span>
                      )}
                      {recipe.supportsWalmartSwap && (
                        <span className="meta-chip">Walmart Swap Ready</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {activeTab === 'shop' && (
        <PantryChecklist
          items={shoppingItems}
          onToggle={(id) =>
            setShoppingItems((prev) =>
              prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
            )
          }
          onAdd={({ name, aisle }) =>
            setShoppingItems((prev) => [
              { id: `custom-${Date.now()}`, name, aisle, checked: false },
              ...prev,
            ])
          }
          onRemove={(id) =>
            setShoppingItems((prev) => prev.filter((i) => i.id !== id))
          }
          onClearChecked={() =>
            setShoppingItems((prev) => prev.filter((i) => !i.checked))
          }
        />
      )}

      {activeTab === 'omega' && (
        <OmegaLabView
          fishProfiles={recipeData.fishProfiles}
          dailyOmegaGoal={dailyGoal}
          loggedOmega={loggedOmega}
          onLogOmega={(grams) => setLoggedOmega((prev) => +(prev + grams).toFixed(2))}
          onResetOmega={() => setLoggedOmega(0)}
        />
      )}

      {/* Android-style Bottom Navigation */}
      <nav className="bottom-nav">
        <button
          className={`nav-item ${activeTab === 'recipes' ? 'active' : ''}`}
          onClick={() => setActiveTab('recipes')}
        >
          <BookOpen size={20} />
          Recipes
        </button>
        <button
          className={`nav-item ${activeTab === 'shop' ? 'active' : ''}`}
          onClick={() => setActiveTab('shop')}
        >
          <ShoppingBag size={20} />
          Walmart List
        </button>
        <button
          className={`nav-item ${activeTab === 'omega' ? 'active' : ''}`}
          onClick={() => setActiveTab('omega')}
        >
          <Activity size={20} />
          Omega Lab
        </button>
        <button
          className="nav-item"
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={20} />
          Add New
        </button>
      </nav>

      {showAddModal && (
        <AddRecipeModal
          onClose={() => setShowAddModal(false)}
          onSaveRecipe={(newRecipe) => setCustomRecipes((prev) => [newRecipe, ...prev])}
        />
      )}

      {showSyncModal && (
        <SyncModal
          onClose={() => setShowSyncModal(false)}
          appVersion={recipeData.appMeta.version}
        />
      )}
    </div>
  );
}
