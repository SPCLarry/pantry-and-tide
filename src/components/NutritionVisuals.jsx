import React from 'react';

export function OmegaMercuryChart({ fishProfiles, selectedFishId, dailyGoal = 1.5, fishIds }) {
  const ids = fishIds || ['mackerel', 'herring', 'yellowfin'];
  const fishes = ids.map((id) => fishProfiles[id]).filter(Boolean);
  const maxOmega = 2.6;
  const maxMercury = 0.42;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Omega-3 Section */}
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px',
          }}
        >
          <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4A6136' }}>
            Omega-3 (EPA + DHA) per Tin
          </span>
          <span className="font-mono" style={{ fontSize: '0.74rem', color: '#B84A27', fontWeight: 600 }}>
            Goal: {dailyGoal}g / day
          </span>
        </div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '9px' }}>
          {/* Goal dashed marker */}
          <div
            style={{
              position: 'absolute',
              left: `${(dailyGoal / maxOmega) * 100}%`,
              top: 0,
              bottom: 0,
              borderLeft: '2px dashed #D99B26',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />
          {fishes.map((fish) => {
            const pct = Math.min(100, (fish.omega3Grams / maxOmega) * 100);
            const isSelected = fish.id === selectedFishId;
            const hitsGoal = fish.omega3Grams >= dailyGoal;
            return (
              <div key={fish.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '3px' }}>
                  <span style={{ fontWeight: isSelected ? 700 : 500, color: isSelected ? '#132A3A' : '#4C5D68' }}>
                    {fish.shortName} {isSelected ? '★' : ''}
                  </span>
                  <span className="font-mono" style={{ fontWeight: 700, color: hitsGoal ? '#4A6136' : '#8F2437' }}>
                    {fish.omega3Grams.toFixed(2)}g
                  </span>
                </div>
                <div style={{ height: '10px', background: '#EFE5D1', borderRadius: '999px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      borderRadius: '999px',
                      background: hitsGoal
                        ? 'linear-gradient(90deg, #4A6136, #749E52)'
                        : 'linear-gradient(90deg, #C9826B, #B84A27)',
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mercury Section */}
      <div style={{ paddingTop: '10px', borderTop: '1px dashed rgba(19, 42, 58, 0.14)' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px',
          }}
        >
          <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8F2437' }}>
            Mercury Level (Lower is Better)
          </span>
          <span className="font-mono" style={{ fontSize: '0.74rem', color: '#4C5D68' }}>
            FDA Mean (ppm)
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
          {fishes.map((fish) => {
            const pct = Math.min(100, (fish.mercuryPpm / maxMercury) * 100);
            const isSelected = fish.id === selectedFishId;
            const isLow = fish.mercuryPpm < 0.1;
            return (
              <div key={fish.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '3px' }}>
                  <span style={{ fontWeight: isSelected ? 700 : 500, color: isSelected ? '#132A3A' : '#4C5D68' }}>
                    {fish.shortName}
                  </span>
                  <span className="font-mono" style={{ fontWeight: 700, color: isLow ? '#4A6136' : '#8F2437' }}>
                    {fish.mercuryPpm.toFixed(3)} ppm {isLow ? '✓ Safe Daily' : '⚠ Occasional'}
                  </span>
                </div>
                <div style={{ height: '10px', background: '#EFE5D1', borderRadius: '999px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${Math.max(6, pct)}%`,
                      height: '100%',
                      borderRadius: '999px',
                      background: isLow ? '#4A6136' : '#8F2437',
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function FlavorRadarSvg({ profile }) {
  const axes = [
    { key: 'umami', label: 'Umami' },
    { key: 'tang', label: 'Sumac Tang' },
    { key: 'herbal', label: 'Herbal' },
    { key: 'crunch', label: 'Crunch' },
    { key: 'richness', label: 'EVOO Rich' },
    { key: 'value', label: 'Value' },
  ];

  const cx = 135;
  const cy = 115;
  const r = 74;

  const getPoint = (index, ratio) => {
    const angle = (Math.PI * 2 * index) / axes.length - Math.PI / 2;
    return [cx + r * ratio * Math.cos(angle), cy + r * ratio * Math.sin(angle)];
  };

  const dataPoints = axes
    .map((axis, i) => getPoint(i, (profile[axis.key] || 70) / 100).join(','))
    .join(' ');

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <svg viewBox="0 0 270 230" width="100%" style={{ maxWidth: '280px', overflow: 'visible' }}>
        {/* Concentric hexagonal rings */}
        {[0.33, 0.66, 1].map((ring) => (
          <polygon
            key={ring}
            points={axes.map((_, i) => getPoint(i, ring).join(',')).join(' ')}
            fill={ring === 1 ? 'rgba(239, 229, 209, 0.45)' : 'none'}
            stroke="rgba(19, 42, 58, 0.16)"
            strokeWidth="1"
            strokeDasharray={ring === 0.66 ? '3 3' : undefined}
          />
        ))}

        {/* Spoke lines */}
        {axes.map((axis, i) => {
          const [x, y] = getPoint(i, 1);
          const [lx, ly] = getPoint(i, 1.24);
          return (
            <g key={axis.key}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(19, 42, 58, 0.14)" strokeWidth="1" />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#132A3A"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {axis.label}
              </text>
            </g>
          );
        })}

        {/* Data polygon */}
        <polygon
          points={dataPoints}
          fill="rgba(184, 74, 39, 0.24)"
          stroke="#B84A27"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Vertices */}
        {axes.map((axis, i) => {
          const [x, y] = getPoint(i, (profile[axis.key] || 70) / 100);
          return <circle key={axis.key} cx={x} cy={y} r="4" fill="#132A3A" stroke="#FCF9F2" strokeWidth="1.5" />;
        })}
      </svg>
    </div>
  );
}

export function CostSavingsCard({ homemadeCost, scoutCost = 7.5, compareLabel = 'Scout Online Avg' }) {
  const savedPerServing = Math.max(0, scoutCost - homemadeCost);
  const pctSaved = Math.round((savedPerServing / scoutCost) * 100);
  const yearlySavings = Math.round(savedPerServing * 4 * 52);

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #E5ECD9 0%, #F7F1E5 100%)',
        border: '1px solid rgba(74, 97, 54, 0.25)',
        borderRadius: '16px',
        padding: '14px 16px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#4A6136' }}>
          Homemade Cost Breakdown
        </span>
        <span className="font-mono" style={{ fontSize: '0.85rem', fontWeight: 700, color: '#4A6136' }}>
          Save {pctSaved}%
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
        <div style={{ background: '#FCF9F2', padding: '10px 12px', borderRadius: '12px', border: '1px solid rgba(19,42,58,0.08)' }}>
          <div style={{ fontSize: '0.72rem', color: '#4C5D68' }}>{compareLabel}</div>
          <div className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#8F2437', textDecoration: 'line-through' }}>
            ${scoutCost.toFixed(2)}
          </div>
        </div>
        <div style={{ background: '#FCF9F2', padding: '10px 12px', borderRadius: '12px', border: '1px solid rgba(74,97,54,0.28)' }}>
          <div style={{ fontSize: '0.72rem', color: '#4C5D68' }}>Your Pantry Copy</div>
          <div className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#4A6136' }}>
            ${homemadeCost.toFixed(2)}
          </div>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: '0.78rem', color: '#132A3A' }}>
        Making this 4× a week saves roughly <strong className="font-mono">${yearlySavings}/year</strong> while maximizing whole-food nutrition.
      </p>
    </div>
  );
}
