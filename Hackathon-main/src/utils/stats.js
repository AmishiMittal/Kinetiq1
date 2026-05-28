export const DAY_ORDER = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function getPlayerStats(player) {
  const history = player?.history || [];
  const sumLoad = history.reduce((acc, point) => acc + (point.load || 0), 0);
  const sumRecovery = history.reduce((acc, point) => acc + (point.recovery || 0), 0);

  return {
    avgLoad: history.length ? Number((sumLoad / history.length).toFixed(2)) : 0,
    avgRecovery: history.length ? Number((sumRecovery / history.length).toFixed(1)) : 0,
  };
}

export function getSquadTrend(athletes) {
  const totalsByDay = {};
  athletes.forEach((player) => {
    (player.history || []).forEach((point) => {
      if (!totalsByDay[point.day]) totalsByDay[point.day] = { sum: 0, count: 0 };
      totalsByDay[point.day].sum += point.load || 0;
      totalsByDay[point.day].count += 1;
    });
  });

  return DAY_ORDER
    .filter((day) => totalsByDay[day])
    .map((day) => ({
      day,
      avgLoad: Number((totalsByDay[day].sum / totalsByDay[day].count).toFixed(2)),
    }));
}

export function getMetricCards(athletes) {
  const highRiskCount = athletes.filter((player) => player.riskScore >= 75).length;
  const mediumRiskCount = athletes.filter((player) => player.riskScore >= 40 && player.riskScore < 75).length;
  const avgRisk = athletes.length
    ? Number((athletes.reduce((acc, player) => acc + player.riskScore, 0) / athletes.length).toFixed(1))
    : 0;

  return [
    { label: 'Total Athletes', value: athletes.length },
    { label: 'High Risk', value: highRiskCount },
    { label: 'Medium Risk', value: mediumRiskCount },
    { label: 'Avg Squad Risk', value: `${avgRisk}%` },
  ];
}

