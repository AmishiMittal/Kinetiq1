import React from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getPlayerStats } from '../utils/stats';

function AthleteDashboard({
  commonPageStyle,
  loading,
  error,
  athletes,
  selectedAthlete,
  selectedAthleteId,
  setSelectedAthleteId,
  onLogout,
}) {
  const athleteStats = selectedAthlete
    ? getPlayerStats(selectedAthlete)
    : { avgLoad: 0, avgRecovery: 0 };

  return (
    <div style={commonPageStyle}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 22 }}>
        <div>
          <h1 style={{ margin: 0, color: '#22c55e' }}>Athlete Dashboard</h1>
          <p style={{ margin: '6px 0 0', color: '#94a3b8' }}>Personal readiness and load monitoring</p>
        </div>
        <button onClick={onLogout} style={{ background: '#1e293b', border: '1px solid #334155', color: '#f8fafc', borderRadius: 10, padding: '8px 12px', cursor: 'pointer' }}>
          Logout
        </button>
      </header>

      {loading && <p>Loading your profile...</p>}
      {error && <p style={{ color: '#f87171' }}>{error}</p>}

      {!loading && selectedAthlete && (
        <div style={{ display: 'grid', gap: 22 }}>
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 18 }}>
            <label htmlFor="athlete-select">Select Athlete</label>
            <select
              id="athlete-select"
              value={selectedAthleteId}
              onChange={(e) => setSelectedAthleteId(e.target.value)}
              style={{ marginLeft: 10, background: '#020617', color: '#f8fafc', border: '1px solid #334155', borderRadius: 8, padding: '8px 10px' }}
            >
              {athletes.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
            <p style={{ color: '#94a3b8' }}>
              Risk Score: {selectedAthlete.riskScore}% | Avg Load: {athleteStats.avgLoad} |
              {' '}Avg Recovery: {athleteStats.avgRecovery}%
            </p>
          </div>

          <div style={{ height: 320, background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 18 }}>
            <h3 style={{ marginTop: 0 }}>Weekly Load Trend</h3>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={selectedAthlete.history || []}>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line type="monotone" dataKey="load" stroke="#60a5fa" strokeWidth={3} />
                <Line type="monotone" dataKey="recovery" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

export default AthleteDashboard;

