import React from 'react';
import { ArrowLeft, LogIn } from 'lucide-react';

function LoginPage({ commonPageStyle, isCoach, onBack, onContinue }) {
  return (
    <div style={{ ...commonPageStyle, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 420, background: '#0f172a', borderRadius: 20, border: '1px solid #1e293b', padding: 28 }}>
        <button onClick={onBack} style={{ background: 'transparent', border: 'none', color: '#93c5fd', cursor: 'pointer', marginBottom: 8 }}>
          <ArrowLeft size={16} /> Back
        </button>
        <h2 style={{ margin: '8px 0 0' }}>{isCoach ? 'Coach Login' : 'Athlete Login'}</h2>
        <p style={{ color: '#94a3b8', fontSize: 13 }}>{isCoach ? 'Enter credentials to open coach dashboard.' : 'Enter credentials to view athlete dashboard.'}</p>
        <input placeholder={isCoach ? 'Coach ID' : 'Athlete ID'} style={{ width: '100%', marginTop: 12, borderRadius: 10, border: '1px solid #334155', background: '#020617', color: '#f8fafc', padding: 12 }} />
        <input placeholder="Password" type="password" style={{ width: '100%', marginTop: 12, borderRadius: 10, border: '1px solid #334155', background: '#020617', color: '#f8fafc', padding: 12 }} />
        <button
          onClick={onContinue}
          style={{ width: '100%', marginTop: 16, background: '#2563eb', color: 'white', border: 'none', borderRadius: 10, padding: 12, cursor: 'pointer', fontWeight: 700 }}
        >
          <LogIn size={16} /> Continue
        </button>
      </div>
    </div>
  );
}

export default LoginPage;

