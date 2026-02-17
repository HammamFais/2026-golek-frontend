import React, { useState, useEffect } from 'react';
import api from './api/axiosInstance';
import { Reservation, Room } from './types';

const AdminReservations: React.FC = () => {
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
                customerName: newRes.customerName,
                startTime: new Date().toISOString(),
                endTime: new Date(Date.now() + 3600000).toISOString() // Default 1 jam
            });
            alert("Berhasil Booking!");
            setShowForm(false);
            fetchData();
        } catch (err) { alert("Gagal!"); }
    };

    const handleFinish = async (id: number) => {
        if (window.confirm("Selesaikan peminjaman ini?")) {
            try {
                await api.delete(`/Reservations/${id}`);
                fetchData();
            } catch (err) { alert("Gagal!"); }
        }
    };

    return (
        <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h3 style={{ color: '#63b3ed' }}>Manajemen Reservasi Aktif</h3>
                <button onClick={() => setShowForm(!showForm)} style={btnTambah}>
                    {showForm ? 'Batal' : '+ Buat Reservasi Baru'}
                </button>
            </div>

            {showForm && (
                <div style={formCard}>
                    <form onSubmit={handleBooking}>
                        <select style={inputStyle} required onChange={e => setNewRes({ ...newRes, roomId: e.target.value })}>
                            <option value="">-- Pilih Ruangan --</option>
                            {availableRooms.map(r => <option key={r.id} value={r.id.toString()}>{r.name}</option>)}
                        </select>
                        <input style={inputStyle} placeholder="Nama Peminjam" required onChange={e => setNewRes({ ...newRes, customerName: e.target.value })} />
                        <button type="submit" style={btnSubmit}>Konfirmasi</button>
                    </form>
                </div>
            )}

            <table border={1} style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
                <thead style={{ backgroundColor: '#2d3748' }}>
                    <tr>
                        <th style={{ padding: '15px' }}>Peminjam</th>
                        <th>Ruangan</th>
                        <th>Aksi Admin</th>
                    </tr>
                </thead>
                <tbody>
                    {reservations.map((res: Reservation) => (
                        <tr key={res.id}>
                            <td style={{ padding: '15px' }}>{res.customerName}</td>
                            <td>{res.roomName}</td>
                            <td>
                                <button onClick={() => handleFinish(res.id)} style={btnFinish}>Selesaikan / Checkout</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const btnTambah = { backgroundColor: '#48bb78', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' };
const btnSubmit = { backgroundColor: '#63b3ed', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', width: '100%' };
const btnFinish = { backgroundColor: '#f56565', color: 'white', border: 'none', padding: '5px 15px', borderRadius: '4px', cursor: 'pointer' };
const formCard = { backgroundColor: '#2d3748', padding: '20px', borderRadius: '10px', marginBottom: '20px' };
const inputStyle = { width: '100%', padding: '10px', marginBottom: '10px', backgroundColor: '#1a202c', color: 'white', border: '1px solid #4a5568', borderRadius: '5px' };

export default AdminReservations;