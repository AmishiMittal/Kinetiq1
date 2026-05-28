import React from 'react';
import { UserCog, Users } from 'lucide-react';

function RoleSelectPage({ commonPageStyle, onCoach, onAthlete }) {
  return (
    <div style={{ ...commonPageStyle, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 760, background: '#0f172a', borderRadius: 20, border: '1px solid #1e293b', padding: 28 }}>
        <h1 style={{ margin: 0, fontSize: 32, color: '#3b82f6', fontWeight: 900 }}>KINETIQ Portal</h1>
        <p style={{ color: '#94a3b8', marginTop: 10 }}>Choose your login experience to continue.</p>
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr 1fr', marginTop: 22 }}>
          <button
            onClick={onCoach}
            style={{ background: '#1e293b', color: '#f8fafc', border: '1px solid #334155', borderRadius: 14, padding: 20, cursor: 'pointer', textAlign: 'left' }}
          >
            <UserCog size={24} color="#60a5fa" />
            <h3 style={{ margin: '10px 0 4px' }}>Coach Login</h3>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: 13 }}>Monitor squad, compare players, and review trends.</p>
          </button>
          <button
            onClick={onAthlete}
            style={{ background: '#1e293b', color: '#f8fafc', border: '1px solid #334155', borderRadius: 14, padding: 20, cursor: 'pointer', textAlign: 'left' }}
          >
            <Users size={24} color="#22c55e" />
            <h3 style={{ margin: '10px 0 4px' }}>Athlete Login</h3>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: 13 }}>View your personal load and recovery profile.</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleSelectPage;

