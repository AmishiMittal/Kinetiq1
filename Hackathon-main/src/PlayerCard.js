import React from 'react';
import { ShieldAlert, User, Activity } from 'lucide-react';

const PlayerCard = ({ name, score, advice }) => {
    // Logic to determine visual urgency
    const isHighRisk = score >= 75;
    const isMediumRisk = score >= 40 && score < 75;

    const statusColor = isHighRisk ? '#ef4444' : isMediumRisk ? '#f59e0b' : '#22c55e';
    const bgColor = isHighRisk ? 'rgba(239, 68, 68, 0.1)' : isMediumRisk ? 'rgba(245, 158, 11, 0.1)' : 'rgba(34, 197, 94, 0.1)';

    return (
        <div style={{
            borderLeft: `6px solid ${statusColor}`,
            backgroundColor: '#1e293b',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.2)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '50%' }}>
                        <User size={20} color="#94a3b8" />
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', margin: 0, color: '#f8fafc' }}>{name}</h3>
                </div>
                <div style={{
                    backgroundColor: bgColor,
                    color: statusColor,
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '800',
                    border: `1px solid ${statusColor}44`
                }}>
                    RISK: {score}%
                </div>
            </div>

            <div style={{
                display: 'flex',
                gap: '10px',
                backgroundColor: 'rgba(0,0,0,0.2)',
                padding: '12px',
                borderRadius: '8px',
                alignItems: 'flex-start'
            }}>
                <ShieldAlert size={18} color={statusColor} style={{ marginTop: '2px', flexShrink: 0 }} />
                <p style={{
                    margin: 0,
                    fontSize: '13px',
                    color: '#cbd5e1',
                    lineHeight: '1.5',
                    fontStyle: 'italic'
                }}>
                    "{advice}"
                </p>
            </div>

            <div style={{ display: 'flex', gap: '15px', borderTop: '1px solid #334155', paddingTop: '12px', marginTop: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Activity size={14} color="#64748b" />
                    <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase' }}>Biometrics Stable</span>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;