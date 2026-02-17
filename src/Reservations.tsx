import React, { useState, useEffect } from 'react';
import api from './api/axiosInstance';
import { Reservation, Room } from './types';

// Tambahkan interface props untuk Auto Refresh
interface Props { onActionSuccess?: () => void; }

const AdminReservations: React.FC<Props> = ({ onActionSuccess }) => {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [newRes, setNewRes] = useState({ roomId: '', customerName: '' });

    const fetchData = async () => {
        try {
            const [resData, roomData] = await Promise.all([
                api.get('/Reservations'),
                api.get('/Rooms')
            ]);
            setReservations(resData.data);
            setAvailableRooms(roomData.data.filter((r: Room) => r.status === 'Available'));
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchData(); }, []);

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/Reservations', {
                roomId: parseInt(newRes.roomId),
                customerName: newRes.customerName
            });
            alert("Savage! Booking Berhasil!");
            setNewRes({ roomId: '', customerName: '' });
            setShowForm(false);
            fetchData();
            if (onActionSuccess) onActionSuccess(); // REFRESH MONITORING OTOMATIS
        } catch (err) { alert("Gagal!"); }
    };

    const handleFinish = async (id: number) => {
        if (window.confirm("Check-out sekarang?")) {
            try {
                await api.delete(`/Reservations/${id}`);
                fetchData();
                if (onActionSuccess) onActionSuccess(); // REFRESH MONITORING OTOMATIS
            } catch (err) { alert("Gagal!"); }
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px', marginBottom: '40px' }}>
                <div style={statCard('linear-gradient(135deg, #0ea5e9, #2563eb)')}>
                    <p style={statLabel}>Total Reservasi</p>
                    <h2 style={statValue}>{reservations.length}</h2>
                </div>
                <div style={statCard('linear-gradient(135deg, #10b981, #059669)')}>
                    <p style={statLabel}>Aktif Saat Ini</p>
                    <h2 style={statValue}>{reservations.length}</h2>
                </div>
                <div style={statCard('linear-gradient(135deg, #6366f1, #4338ca)')}>
                    <p style={statLabel}>Ready Rooms</p>
                    <h2 style={statValue}>{availableRooms.length}</h2>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h3 style={{ margin: 0, color: '#94a3b8' }}>Daftar Peminjaman</h3>
                <button onClick={() => setShowForm(!showForm)} style={btnPrimary}>
                    {showForm ? '✖ Tutup' : '➕ Buat Booking'}
                </button>
            </div>

            {showForm && (
                <div style={glassCardStyle}>
                    <form onSubmit={handleBooking} style={{ display: 'flex', gap: '15px' }}>
                        <select style={inputDark} required value={newRes.roomId} onChange={e => setNewRes({ ...newRes, roomId: e.target.value })}>
                            <option value="">-- Pilih Ruangan --</option>
                            {availableRooms.map(r => <option key={r.id} value={r.id.toString()}>{r.name}</option>)}
                        </select>
                        <input style={inputDark} placeholder="Nama Peminjam..." required value={newRes.customerName} onChange={e => setNewRes({ ...newRes, customerName: e.target.value })} />
                        <button type="submit" style={btnSuccess}>Konfirmasi</button>
                    </form>
                </div>
            )}

            <div style={tableContainer}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                            <th style={thStyle}>CUSTOMER</th>
                            <th style={thStyle}>RUANGAN</th>
                            <th style={thStyle}>STATUS</th>
                            <th style={thStyle}>AKSI</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reservations.map((res) => (
                            <tr key={res.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <td style={tdStyle}>{res.customerName}</td>
                                <td style={tdStyle}><span style={{ color: '#38bdf8' }}>{res.roomName}</span></td>
                                <td style={tdStyle}><span style={badgeActive}>IN-USE</span></td>
                                <td style={tdStyle}>
                                    <button onClick={() => handleFinish(res.id)} style={btnDanger}>Checkout</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const statCard = (bg: string) => ({ background: bg, padding: '25px', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)' });
const statLabel = { margin: 0, fontSize: '0.85rem', fontWeight: 'bold', textTransform: 'uppercase' as const, opacity: 0.8 };
const statValue = { margin: '10px 0 0 0', fontSize: '2.5rem' };
const glassCardStyle = { background: 'rgba(30, 41, 59, 0.5)', padding: '25px', borderRadius: '20px', marginBottom: '30px', border: '1px solid rgba(255,255,255,0.1)' };
const inputDark = { flex: 1, padding: '12px 18px', backgroundColor: '#0f172a', color: 'white', border: '1px solid #334155', borderRadius: '12px' };
const tableContainer = { background: '#1e293b', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' };
const thStyle = { padding: '20px', textAlign: 'left' as const, fontSize: '0.75rem', color: '#64748b' };
const tdStyle = { padding: '20px', fontSize: '0.95rem' };
const badgeActive = { backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '4px 12px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 'bold' };
const btnPrimary = { backgroundColor: '#38bdf8', color: '#0f172a', border: 'none', padding: '10px 24px', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' };
const btnSuccess = { backgroundColor: '#4ade80', color: '#0f172a', border: 'none', padding: '10px 24px', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' };
const btnDanger = { backgroundColor: 'rgba(248, 113, 113, 0.1)', color: '#f87171', border: '1px solid #f87171', padding: '6px 16px', borderRadius: '10px', cursor: 'pointer' };

export default AdminReservations;