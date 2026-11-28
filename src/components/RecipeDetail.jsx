import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Sparkles,
  Flame,
  Scale,
  ShoppingBasket,
  RotateCcw,
  Play,
  Pause,
} from 'lucide-react';
import { OmegaMercuryChart, FlavorRadarSvg, CostSavingsCard } from './NutritionVisuals';

function formatAmount(amount, scale) {
  const val = amount * scale;
  if (Math.abs(val - Math.round(val)) < 0.05) return String(Math.round(val));
  const fracMap = [
    [0.25, '¼'],
    [0.33, '⅓'],
    [0.5, '½'],
    [0.66, '⅔'],
    [0.75, '¾'],
  ];
  const whole = Math.floor(val);
  const rem = val - whole;
  for (const [num, sym] of fracMap) {
    if (Math.abs(rem - num) < 0.09) {
      return whole > 0 ? `${whole} ${sym}` : sym;
    }
  }
  return val.toFixed(1);
}

function StepTimer({ seconds }) {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || remaining <= 0) return;
    const id = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, remaining]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const display = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="timer-box">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Clock size={16} color="#E7C278" />
        <span className="font-mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
          {remaining === 0 ? 'DONE!' : display}
        </span>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          className="timer-btn"
          onClick={(e) => {
            e.stopPropagation();
            if (remaining === 0) setRemaining(seconds);
            setRunning((r) => !r);
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            {running ? <Pause size={13} /> : <Play size={13} />}
            {running ? 'Pause' : remaining === 0 ? 'Restart' : 'Start Timer'}
          </span>
        </button>
        {remaining !== seconds && (
          <button
            className="timer-btn"
            style={{ background: 'rgba(255,255,255,0.16)', color: '#FCF9F2' }}
            onClick={(e) => {
              e.stopPropagation();
              setRunning(false);
              setRemaining(seconds);
            }}
          >
            <RotateCcw size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

export default function RecipeDetail({
  recipe,
  fishProfiles,
  dailyOmegaGoal,
  onBack,
  onAddIngredientsToShoppingList,
}) {
  const [selectedFishId, setSelectedFishId] = useState(recipe.defaultFish || 'mackerel');
  const [walmartSwap, setWalmartSwap] = useState(true);
  const [scale, setScale] = useState(1);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [completedSteps, setCompletedSteps] = useState({});
  const [addedToast, setAddedToast] = useState(false);

  const fishOptions = recipe.fishOptions || ['mackerel', 'herring', 'yellowfin'];
  const activeFish = recipe.supportsFishSwap ? fishProfiles[selectedFishId] : null;
  const activeCost = activeFish ? activeFish.costPerServing : recipe.costPerServing;

  const toggleIngredient = (idx) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleStep = (idx) => {
    setCompletedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleSendToList = () => {
    const items = recipe.ingredients.map((ing) => {
      if (ing.fishDynamic && activeFish) {
        return {
          name: `${activeFish.name} (${activeFish.walmartPick})`,
          aisle: ing.aisle || 'Canned Seafood',
        };
      }
      if (walmartSwap && ing.walmartSwapName) {
        return { name: ing.walmartSwapName, aisle: ing.aisle || 'Spices & Baking' };
      }
      return { name: ing.name, aisle: ing.aisle || 'Pantry' };
    });
    onAddIngredientsToShoppingList(items);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2200);
  };

  const doneCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPct = Math.round((doneCount / recipe.steps.length) * 100);

  return (
    <div>
      {/* Full-bleed Artistic Hero */}
      <div className="detail-hero">
        <img src={recipe.heroImage} alt={recipe.title} />
        <div className="detail-hero-overlay">
          <button className="back-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Recipes
          </button>
          <div className="detail-hero-text">
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                background: recipe.accent,
                padding: '4px 10px',
                borderRadius: '999px',
              }}
            >
              {recipe.tag}
            </span>
            <h1 className="font-display">{recipe.title}</h1>
            <p>{recipe.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="detail-content">
        {/* Story Card */}
        <p style={{ margin: 0, fontSize: '0.94rem', color: '#2E3F4A', lineHeight: 1.6 }}>
          {recipe.story}
        </p>

        {/* Nutrition & Make-Ahead Highlights (for hearty stews & meal-prep dishes) */}
        {(recipe.nutritionBadges || recipe.crockPotNote) && (
          <div className="editorial-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recipe.nutritionBadges && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {recipe.nutritionBadges.map((badge, i) => (
                  <span
                    key={i}
                    className="font-mono"
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: i === 0 ? '#E5ECD9' : '#F7F1E5',
                      color: i === 0 ? '#4A6136' : '#132A3A',
                      border: '1px solid rgba(19, 42, 58, 0.12)',
                    }}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}
            {recipe.crockPotNote && (
              <div
                style={{
                  background: '#F9EED3',
                  border: '1px solid rgba(217, 155, 38, 0.35)',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  fontSize: '0.82rem',
                  color: '#132A3A',
                }}
              >
                <strong>Crock-Pot / Oven Option:</strong> {recipe.crockPotNote}
              </div>
            )}
          </div>
        )}

        {/* Fish & Walmart Swap Studio */}
        {(recipe.supportsFishSwap || recipe.supportsWalmartSwap) && (
          <div className="editorial-card">
            <h3 className="font-display">
              <Sparkles size={18} color="#B84A27" /> Customize Your Tin &amp; Pantry
            </h3>

            {recipe.supportsFishSwap && (
              <>
                <div className="segmented-control" style={{ gridTemplateColumns: `repeat(${fishOptions.length}, 1fr)` }}>
                  {fishOptions.map((fid) => (
                    <button
                      key={fid}
                      className={`segment-btn ${selectedFishId === fid ? 'active' : ''}`}
                      onClick={() => setSelectedFishId(fid)}
                    >
                      {fishProfiles[fid]?.shortName}
                    </button>
                  ))}
                </div>

                {activeFish && (
                  <div
                    style={{
                      background: '#F7F1E5',
                      borderRadius: '14px',
                      padding: '12px 14px',
                      marginBottom: '12px',
                      fontSize: '0.83rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <strong>{activeFish.name}</strong>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: activeFish.omega3Grams >= dailyOmegaGoal ? '#4A6136' : '#8F2437',
                        }}
                      >
                        {activeFish.omega3Grams}g Omega-3 · {activeFish.proteinGrams}g Protein
                      </span>
                    </div>
                    <div style={{ color: '#4C5D68', marginBottom: '5px' }}>{activeFish.flavorNote}</div>
                    <div style={{ fontSize: '0.76rem', color: '#132A3A', fontWeight: 600 }}>
                      Walmart Pick: {activeFish.walmartPick}
                    </div>
                  </div>
                )}
              </>
            )}

            {recipe.supportsWalmartSwap && (
              <div className="toggle-row">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                    Walmart-Guaranteed Sumac Swap
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#4C5D68' }}>
                    {walmartSwap
                      ? 'Using Dried Lemon Peel + Citric Acid / Fresh Lemon Zest (zero online ordering)'
                      : 'Using authentic ground ruby Sumac (Mediterranean / specialty spice aisle)'}
                  </div>
                </div>
                <button
                  className={`switch-btn ${walmartSwap ? 'on' : ''}`}
                  onClick={() => setWalmartSwap((w) => !w)}
                  aria-label="Toggle Walmart Sumac Swap"
                >
                  <div className="switch-thumb" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Ingredients + Batch Scaler */}
        <div className="editorial-card">
          <div className="scaler-row">
            <h3 className="font-display" style={{ margin: 0 }}>
              <Scale size={18} color="#4A6136" /> Ingredients
            </h3>
            <div className="scaler-pills">
              {[1, 2, 4].map((mult) => (
                <button
                  key={mult}
                  className={`scaler-pill ${scale === mult ? 'active' : ''}`}
                  onClick={() => setScale(mult)}
                >
                  {mult}×
                </button>
              ))}
            </div>
          </div>

          <div style={{ fontSize: '0.78rem', color: '#4C5D68', marginBottom: '8px' }}>
            Yields <strong>{recipe.defaultServings * scale}</strong>{' '}
            {recipe.defaultServings * scale === 1 ? 'serving' : 'servings'} · Tap items as you gather them
          </div>

          <div>
            {recipe.ingredients.map((ing, idx) => {
              const isChecked = !!checkedIngredients[idx];
              const displayName =
                ing.fishDynamic && activeFish
                  ? activeFish.name
                  : walmartSwap && ing.walmartSwapName
                    ? ing.walmartSwapName
                    : ing.name;
              const displayAmount =
                walmartSwap && ing.walmartSwapAmount != null
                  ? formatAmount(ing.walmartSwapAmount, scale)
                  : formatAmount(ing.amount, scale);
              const displayUnit =
                walmartSwap && ing.walmartSwapUnit ? ing.walmartSwapUnit : ing.unit;

              return (
                <div
                  key={idx}
                  className={`ingredient-item ${isChecked ? 'checked' : ''}`}
                  onClick={() => toggleIngredient(idx)}
                >
                  <div className={`check-circle ${isChecked ? 'checked' : ''}`}>
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="ingredient-name">
                      <span className="font-mono" style={{ color: '#B84A27', marginRight: '6px' }}>
                        {displayAmount} {displayUnit}
                      </span>
                      {displayName}
                    </div>
                    {(ing.note || ing.walmartSwapNote) && (
                      <div className="ingredient-note">
                        {walmartSwap && ing.walmartSwapNote ? ing.walmartSwapNote : ing.note}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <button className="secondary-btn" style={{ marginTop: '14px' }} onClick={handleSendToList}>
            <ShoppingBasket size={17} />
            {addedToast ? 'Added to Walmart Shopping List ✓' : 'Add Ingredients to Walmart List'}
          </button>
        </div>

        {/* Visual Step-by-Step Cooking Breakdown */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h3 className="font-display" style={{ margin: 0, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Flame size={19} color="#B84A27" /> Step-by-Step Method
            </h3>
            <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#4A6136' }}>
              {progressPct}% Done
            </span>
          </div>

          {/* Progress Bar */}
          <div style={{ height: '7px', background: '#EFE5D1', borderRadius: '999px', overflow: 'hidden', marginBottom: '14px' }}>
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #B84A27, #4A6136)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recipe.steps.map((step, idx) => {
              const isDone = !!completedSteps[idx];
              return (
                <div
                  key={idx}
                  className={`step-card ${isDone ? 'done' : ''}`}
                  onClick={() => toggleStep(idx)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="step-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="step-num">{isDone ? <Check size={16} strokeWidth={3} /> : idx + 1}</div>
                      <h4 className="font-display" style={{ margin: 0, fontSize: '1.06rem' }}>
                        {step.title}
                      </h4>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#2C3D47', lineHeight: 1.58 }}>
                    {step.body}
                  </p>
                  {step.visualCue && (
                    <div className="step-cue">
                      <span>Look for:</span> {step.visualCue}
                    </div>
                  )}
                  {step.durationSeconds > 0 && <StepTimer seconds={step.durationSeconds} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Nutrition & Omega-3 / Mercury Data Visualizations */}
        {recipe.supportsFishSwap && (
          <div className="editorial-card">
            <h3 className="font-display">Omega-3 vs. Mercury Comparison</h3>
            <OmegaMercuryChart
              fishProfiles={fishProfiles}
              selectedFishId={selectedFishId}
              dailyGoal={dailyOmegaGoal}
              fishIds={fishOptions}
            />
          </div>
        )}

        {/* Artistic Flavor Compass */}
        {recipe.flavorProfile && (
          <div className="editorial-card">
            <h3 className="font-display">Flavor &amp; Texture Compass</h3>
            <FlavorRadarSvg profile={recipe.flavorProfile} />
          </div>
        )}

        {/* Cost Savings Visual */}
        <CostSavingsCard
          homemadeCost={activeCost}
          scoutCost={recipe.scoutComparePrice || 7.5}
          compareLabel={recipe.compareLabel || 'Scout Online Avg'}
        />
      </div>
    </div>
  );
}
