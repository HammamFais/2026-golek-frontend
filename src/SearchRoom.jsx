import React, { useState } from 'react';
import api from './api/axiosInstance'; // Memakai koneksi yang kita buat tadi

function SearchRoom() {
    const [capacity, setCapacity] = useState(0);
    const [rooms, setRooms] = useState([]);

    const handleSearch = async () => {
        try {
            // Menembak endpoint search (Fitur 6) dari backend kamu
            const response = await api.get(`/Rooms/search?minCapacity=${capacity}`);
            setRooms(response.data);
        } catch (error) {
            console.error("Gagal narik data, King!", error);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>🔍 Cari Ruangan (Fitur 6)</h2>
            <input
                type="number"
                placeholder="Min Kapasitas"
                onChange={(e) => setCapacity(e.target.value)}
                style={{ padding: '10px', marginRight: '10px' }}
            />
            <button onClick={handleSearch} style={{ padding: '10px' }}>Cari Sekarang!</button>

            <ul style={{ marginTop: '20px' }}>
                {rooms.map((room) => (
                    <li key={room.id} style={{ marginBottom: '10px' }}>
                        <strong>{room.name}</strong> - Kapasitas: {room.capacity} - Status: {room.status}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SearchRoom;