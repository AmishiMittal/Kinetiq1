import React, { useEffect, useMemo, useState } from 'react';
import AthleteDashboard from './pages/AthleteDashboard';
import CoachDashboard from './pages/CoachDashboard';
import LoginPage from './pages/LoginPage';
import RoleSelectPage from './pages/RoleSelectPage';
import { DAY_ORDER, getMetricCards, getPlayerStats, getSquadTrend } from './utils/stats';

const API_BASE = process.env.REACT_APP_API_BASE_URL || '';

function App() {
  const [page, setPage] = useState('role-select');
  const [athletes, setAthletes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedAthleteId, setSelectedAthleteId] = useState('');
  const [selectedComparisonIds, setSelectedComparisonIds] = useState([]);

  const fetchSquad = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/squad?count=10`);
      if (!res.ok) throw new Error(`Backend returned ${res.status}`);
      const payload = await res.json();
      const squad = payload.athletes || [];
      setAthletes(squad);
      if (squad.length) {
        setSelectedAthleteId((prev) => (prev ? prev : String(squad[0].id)));
      }
    } catch (e) {
      setError('Unable to fetch squad data from backend.');
      setAthletes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSquad();
  }, []);

  const squadTrend = useMemo(() => getSquadTrend(athletes), [athletes]);

  const comparisonPlayers = useMemo(
    () => athletes.filter((player) => selectedComparisonIds.includes(String(player.id))),
    [athletes, selectedComparisonIds]
  );

  const comparisonStats = useMemo(
    () =>
      comparisonPlayers.map((player) => {
        const stats = getPlayerStats(player);
        return {
          name: player.name,
          riskScore: player.riskScore,
          avgLoad: stats.avgLoad,
          avgRecovery: stats.avgRecovery,
        };
      }),
    [comparisonPlayers]
  );

  const comparisonTrend = useMemo(() => {
    return DAY_ORDER
      .map((day) => {
        const row = { day };
        comparisonPlayers.forEach((player) => {
          const dayData = (player.history || []).find((point) => point.day === day);
          row[player.name] = dayData?.load || null;
        });
        return row;
      })
      .filter((row) => comparisonPlayers.some((player) => row[player.name] !== null));
  }, [comparisonPlayers]);

  const selectedAthlete = useMemo(
    () => athletes.find((player) => String(player.id) === String(selectedAthleteId)),
    [athletes, selectedAthleteId]
  );

  const metricCards = useMemo(() => getMetricCards(athletes), [athletes]);

  const commonPageStyle = {
    minHeight: '100vh',
    backgroundColor: '#020617',
    color: '#f8fafc',
    padding: '32px',
    fontFamily: 'Inter, system-ui, sans-serif',
  };

  const compareToggle = (id) => {
    const idString = String(id);
    setSelectedComparisonIds((prev) => {
      if (prev.includes(idString)) return prev.filter((item) => item !== idString);
      if (prev.length >= 4) return prev;
      return [...prev, idString];
    });
  };

  if (page === 'role-select') {
    return (
      <RoleSelectPage
        commonPageStyle={commonPageStyle}
        onCoach={() => setPage('coach-login')}
        onAthlete={() => setPage('athlete-login')}
      />
    );
  }

  if (page === 'coach-login' || page === 'athlete-login') {
    return (
      <LoginPage
        commonPageStyle={commonPageStyle}
        isCoach={page === 'coach-login'}
        onBack={() => setPage('role-select')}
        onContinue={() => setPage(page === 'coach-login' ? 'coach-dashboard' : 'athlete-dashboard')}
      />
    );
  }

  if (page === 'athlete-dashboard') {
    return (
      <AthleteDashboard
        commonPageStyle={commonPageStyle}
        loading={loading}
        error={error}
        athletes={athletes}
        selectedAthlete={selectedAthlete}
        selectedAthleteId={selectedAthleteId}
        setSelectedAthleteId={setSelectedAthleteId}
        onLogout={() => setPage('role-select')}
      />
    );
  }

  return (
    <CoachDashboard
      commonPageStyle={commonPageStyle}
      loading={loading}
      error={error}
      athletes={athletes}
      metricCards={metricCards}
      squadTrend={squadTrend}
      selectedComparisonIds={selectedComparisonIds}
      onCompareToggle={compareToggle}
      comparisonStats={comparisonStats}
      comparisonTrend={comparisonTrend}
      comparisonPlayers={comparisonPlayers}
      onRefresh={fetchSquad}
      onLogout={() => setPage('role-select')}
    />
  );
}

export default App;