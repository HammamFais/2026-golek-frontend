import React, { useState, useEffect } from 'react';
import api from './api/axiosInstance';
import SearchRoom from './SearchRoom'; // Baris 3
import Reports from './Reports';     // Baris 4
import AdminReservations from './Reservations';
import { Room } from './types';

const App: React.FC = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [view, setView] = useState<'list' | 'search' | 'report' | 'reservation'>('list');

    const loadRooms = async () => {
        try {
            const res = await api.get('/Rooms');
            setRooms(res.data);
        } catch (err) { console.error(err); }
    };

    useEffect(() => { loadRooms(); }, []);

    return (
        <div style={{ backgroundColor: '#1a202c', minHeight: '100vh', color: 'white' }}>
            <nav style={{ padding: '20px', backgroundColor: '#2d3748', display: 'flex', gap: '15px' }}>
                <button onClick={() => setView('list')}>Monitoring</button>
                <button onClick={() => setView('reservation')}>Reservasi</button>
                <button onClick={() => setView('search')}>Cari</button>
                <button onClick={() => setView('report')}>Laporan</button>
            </nav>

            <main style={{ padding: '30px' }}>
                {/* Sekarang Baris 3 & 4 Gak Abu-Abu lagi karena dipanggil di sini */}
                {view === 'list' && <h3>Daftar Ruangan ({rooms.length})</h3>}
                {view === 'reservation' && <AdminReservations />}
                {view === 'search' && <SearchRoom />}
                {view === 'report' && <Reports />}
            </main>
        </div>
    );
};

export default App;