import React from 'react';
import { Fish, ShieldCheck, AlertTriangle, PlusCircle, RotateCcw } from 'lucide-react';
import { OmegaMercuryChart } from './NutritionVisuals';

export default function OmegaLabView({
  fishProfiles,
  dailyOmegaGoal,
  loggedOmega,
  onLogOmega,
  onResetOmega,
}) {
  const fishes = [
    fishProfiles.mackerel,
    fishProfiles.salmon,
    fishProfiles.herring,
    fishProfiles.yellowfin,
  ].filter(Boolean);

  return (
    <div style={{ padding: '0 20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Quick Daily Logger */}
      <div className="editorial-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3 className="font-display" style={{ margin: 0 }}>
            <Fish size={18} color="#132A3A" /> Log Today&apos;s Seafood
          </h3>
          {loggedOmega > 0 && (
            <button
              onClick={onResetOmega}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#B84A27',
                fontSize: '0.76rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          )}
        </div>
        <p style={{ margin: '0 0 12px', fontSize: '0.84rem', color: '#4C5D68' }}>
          Tap a tin below as you eat it alongside your steel-cut oatmeal to track your{' '}
          <strong className="font-mono">{dailyOmegaGoal}g</strong> daily Omega-3 target.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {fishes.map((fish) => (
            <button
              key={fish.id}
              onClick={() => onLogOmega(fish.omega3Grams)}
              style={{
                background: '#F7F1E5',
                border: '1px solid rgba(19,42,58,0.14)',
                borderRadius: '14px',
                padding: '10px 8px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                color: '#132A3A',
              }}
            >
              <PlusCircle size={18} color="#4A6136" />
              <span style={{ fontWeight: 700, fontSize: '0.78rem' }}>{fish.shortName}</span>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#4A6136', fontWeight: 700 }}>
                +{fish.omega3Grams}g
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Full Comparison Chart */}
      <div className="editorial-card">
        <h3 className="font-display">Mercury vs. Omega-3 Atlas</h3>
        <OmegaMercuryChart
          fishProfiles={fishProfiles}
          selectedFishId="mackerel"
          dailyGoal={dailyOmegaGoal}
          fishIds={['mackerel', 'salmon', 'herring', 'yellowfin']}
        />
      </div>

      {/* Buying Guide Cards */}
      {fishes.map((fish) => {
        const isSafeDaily = fish.mercuryPpm < 0.1;
        return (
          <div key={fish.id} className="editorial-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <h4 className="font-display" style={{ margin: 0, fontSize: '1.08rem' }}>
                {fish.name}
              </h4>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '3px 9px',
                  borderRadius: '999px',
                  background: isSafeDaily ? '#E5ECD9' : '#F3DFD6',
                  color: isSafeDaily ? '#4A6136' : '#8F2437',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {isSafeDaily ? <ShieldCheck size={12} /> : <AlertTriangle size={12} />}
                {fish.badge}
              </span>
            </div>
            <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: '#4C5D68' }}>{fish.flavorNote}</p>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#132A3A', marginBottom: '4px' }}>
              Walmart Pick: {fish.walmartPick}
            </div>
            <div style={{ fontSize: '0.76rem', color: isSafeDaily ? '#4A6136' : '#8F2437' }}>
              {fish.cautionNote}
            </div>
          </div>
        );
      })}
    </div>
  );
}
