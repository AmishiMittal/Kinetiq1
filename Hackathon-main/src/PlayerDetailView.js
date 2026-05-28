// src/PlayerDetailView.js
import React from 'react';
import { ArrowLeft, RefreshCw, Heart, Moon } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import PlayerCard from './PlayerCard'; // Fixed import path

const PlayerDetailView = ({ player, onBack }) => {
    // Verify player exists to prevent crashes
    if (!player) return null;

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', color: 'white' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <ArrowLeft size={20} /> Back to Squad
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
                <div style={{ backgroundColor: '#1e293b', padding: '25px', borderRadius: '24px' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: '900' }}>{player.name}</h2>
                    <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <div style={{ background: '#0f172a', padding: '15px', borderRadius: '15px' }}>
                            <Heart size={18} color="#ef4444" />
                            <div style={{ fontSize: '20px', fontWeight: 'bold' }}>62 bpm</div>
                        </div>
                    </div>
                </div>

                <div style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '24px' }}>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={player.history}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis dataKey="day" stroke="#475569" />
                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} />
                            <Area type="monotone" dataKey="load" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default PlayerDetailView; // This fixes the "module has no exports" error