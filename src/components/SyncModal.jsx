import React from 'react';
import { X, Smartphone, GitBranch, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function SyncModal({ onClose, appVersion }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h2 className="font-display" style={{ margin: 0, fontSize: '1.35rem' }}>
            Android Install &amp; Auto-Updates
          </h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <p style={{ fontSize: '0.88rem', color: '#4C5D68', marginTop: 0 }}>
          <strong>Pantry &amp; Tide v{appVersion}</strong> is built as an offline-ready Android Progressive Web App (PWA). No APK cables or sideloading needed!
        </p>

        <div className="editorial-card" style={{ marginBottom: '12px' }}>
          <h4 className="font-display" style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Smartphone size={17} color="#B84A27" /> 1. Install on Android Home Screen
          </h4>
          <ol style={{ margin: 0, paddingLeft: '18px', fontSize: '0.84rem', color: '#2C3D47', lineHeight: 1.6 }}>
            <li>Open your GitHub Pages URL in <strong>Chrome on Android</strong>.</li>
            <li>Tap the <strong>⋮ menu</strong> (top-right) and choose <strong>Add to Home screen → Install app</strong>.</li>
            <li>It launches full-screen with its custom mackerel-tin icon and works offline in Walmart!</li>
          </ol>
        </div>

        <div className="editorial-card" style={{ marginBottom: '12px' }}>
          <h4 className="font-display" style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <GitBranch size={17} color="#4A6136" /> 2. Zero-Touch GitHub Updates
          </h4>
          <p style={{ margin: 0, fontSize: '0.84rem', color: '#2C3D47', lineHeight: 1.6 }}>
            Whenever you edit <code>src/data/recipes.json</code> (even directly from the GitHub website or mobile app!) and commit to <code>main</code>, GitHub Actions automatically rebuilds and publishes the new version. Next time you open the app on Android, it silently updates itself.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            window.location.reload();
          }}
        >
          <RefreshCw size={16} /> Check for Updates Now
        </button>
      </div>
    </div>
  );
}
