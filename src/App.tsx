import React, { useState, useEffect } from 'react';
import api from './api/axiosInstance';
import AdminReservations from './Reservations';
import Reports from './Reports';
import SearchRoom from './SearchRoom';
import { Room, Reservation } from './types';

const App: React.FC = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [reservations, setReservations] = useState<Reservation[]>([]);

    const loadAllData = async () => {
        try {
            const [resRooms, resReservations] = await Promise.all([
                api.get('/Rooms'),
                api.get('/Reservations')
            ]);
            setRooms(resRooms.data);
            setReservations(resReservations.data);
        } catch (err) { console.error("Gagal sinkron data, King!"); }
    };

    useEffect(() => { loadAllData(); }, []);

    return (
        <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', width: '100vw', color: 'white', fontFamily: 'Inter, sans-serif' }}>
            <nav style={navStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <h2 style={{ margin: 0, color: '#38bdf8', letterSpacing: '1px' }}>GO-LEK PENS</h2>
                    <div style={onlineBadge}>
                        <div style={pulseDot} />
                        <span style={{ fontSize: '0.75rem', color: '#48bb78', fontWeight: 'bold' }}>SYSTEM LIVE</span>
                    </div>
                </div>
                <button onClick={loadAllData} style={btnRefresh}>🔄 Sync Data</button>
            </nav>

            <main style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <section>
                    <h3 style={sectionTitle}>📊 Monitoring Real-time</h3>
                    <div style={roomGrid}>
                        {rooms.map(room => (
                            <div key={room.id} style={roomCard(room.status)}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <h4 style={{ margin: 0 }}>{room.name}</h4>
                                    <span style={badge(room.status)}>{room.status}</span>
                                </div>
                                <p style={{ margin: '10px 0 0 0', opacity: 0.6, fontSize: '0.8rem' }}>👥 Kapasitas: {room.capacity}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                    <section style={glassCard}>
                        <AdminReservations onActionSuccess={loadAllData} />
                    </section>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <section style={glassCard}>
                            <h3 style={{ ...sectionTitle, marginBottom: '15px' }}>🔍 Cari Ruangan</h3>
                            <SearchRoom />
                        </section>
                        <section style={glassCard}>
                            {/* OPER DATA ROOMS KE SINI BIAR REALTIME */}
                            <Reports roomsData={rooms} />
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

const navStyle: React.CSSProperties = { padding: '1.2rem 2.5rem', backgroundColor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(12px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', position: 'sticky', top: 0, zIndex: 100 };
const onlineBadge = { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(72, 187, 120, 0.15)', padding: '4px 12px', borderRadius: '20px' };
const pulseDot = { width: '8px', height: '8px', backgroundColor: '#48bb78', borderRadius: '50%', boxShadow: '0 0 10px #48bb78' };
const btnRefresh = { backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', border: '1px solid #38bdf8', padding: '8px 16px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' };
const sectionTitle = { margin: '0 0 20px 0', fontSize: '1.1rem', color: '#94a3b8' };
const roomGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' };
const roomCard = (status: string) => ({ background: 'linear-gradient(145deg, #1e293b, #0f172a)', padding: '20px', borderRadius: '18px', border: `1px solid ${status === 'Available' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(248, 113, 113, 0.1)'}` });
const badge = (status: string) => ({ backgroundColor: status === 'Available' ? 'rgba(72, 187, 120, 0.2)' : 'rgba(245, 101, 101, 0.2)', color: status === 'Available' ? '#4ade80' : '#f87171', padding: '4px 10px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 'bold' });
const glassCard = { background: 'rgba(30, 41, 59, 0.4)', padding: '2rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' };

export default App;