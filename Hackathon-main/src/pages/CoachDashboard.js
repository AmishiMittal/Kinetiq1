import React from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import PlayerCard from '../PlayerCard';

function CoachDashboard({
  commonPageStyle,
  loading,
  error,
  athletes,
  metricCards,
  squadTrend,
  selectedComparisonIds,
  onCompareToggle,
  comparisonStats,
  comparisonTrend,
  comparisonPlayers,
  onRefresh,
  onLogout,
}) {
  return (
    <div style={commonPageStyle}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, color: '#3b82f6' }}>Coach Dashboard</h1>
          <p style={{ margin: '6px 0 0', color: '#94a3b8' }}>Squad risk monitoring, comparison, and statistics</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onRefresh} style={{ background: '#1e293b', border: '1px solid #334155', color: '#f8fafc', borderRadius: 10, padding: '8px 12px', cursor: 'pointer' }}>
            <RefreshCw size={14} /> Refresh
          </button>
          <button onClick={onLogout} style={{ background: '#7f1d1d', border: '1px solid #ef4444', color: '#f8fafc', borderRadius: 10, padding: '8px 12px', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 18 }}>
        {metricCards.map((card) => (
          <div key={card.label} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 14, padding: 16 }}>
            <div style={{ color: '#94a3b8', fontSize: 12 }}>{card.label}</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 5 }}>{card.value}</div>
          </div>
        ))}
      </section>

      <main style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <section style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Squad Alerts</h3>
          {loading && <p>Loading squad...</p>}
          {error && <p style={{ color: '#f87171' }}>{error}</p>}
          {!loading &&
            athletes.map((player) => (
              <PlayerCard key={player.id} name={player.name} score={player.riskScore} advice={player.advice} />
            ))}
        </section>

        <section style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Squad Weekly Load Trend</h3>
          <div style={{ height: 230 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={squadTrend}>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0.5, 2.2]} />
                <Tooltip />
                <Line type="monotone" dataKey="avgLoad" stroke="#60a5fa" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <h3>Compare Players (max 4)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
            {athletes.map((player) => (
              <label key={player.id} style={{ fontSize: 13, color: '#cbd5e1' }}>
                <input
                  type="checkbox"
                  checked={selectedComparisonIds.includes(String(player.id))}
                  onChange={() => onCompareToggle(player.id)}
                  style={{ marginRight: 8 }}
                />
                {player.name}
              </label>
            ))}
          </div>

          {comparisonStats.length > 0 ? (
            <>
              <div style={{ height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonStats}>
                    <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="riskScore" fill="#ef4444" name="Risk %" />
                    <Bar dataKey="avgRecovery" fill="#22c55e" name="Recovery %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ height: 220, marginTop: 8 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={comparisonTrend}>
                    <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                    <XAxis dataKey="day" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />
                    <Legend />
                    {comparisonPlayers.map((player, index) => (
                      <Line
                        key={player.id}
                        type="monotone"
                        dataKey={player.name}
                        stroke={['#60a5fa', '#f97316', '#a78bfa', '#22c55e'][index]}
                        strokeWidth={2}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : (
            <p style={{ color: '#94a3b8' }}>
              <ShieldAlert size={14} /> Select players to view comparison statistics.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default CoachDashboard;

