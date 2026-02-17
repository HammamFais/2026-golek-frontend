import React, { useState } from 'react';
import api from './api/axiosInstance';

function SearchRoom() {
    const [name, setName] = useState('');
    const [results, setResults] = useState([]);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!name.trim()) {
            setResults([]);
            setSearched(false);
            return;
        }

        try {
            const url = `/Rooms/search?name=${encodeURIComponent(name)}`;
            console.log("URL yang dikirim:", url); // 👈 Cek di F12 Console
            const response = await api.get(url);
            console.log("Data balik dari backend:", response.data); // 👈 Cek ini juga
            setResults(response.data);
            setSearched(true);
        } catch (error) {
            console.error("Gagal cari ruangan!", error);
        }
    };

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Ketik nama ruangan (misal: Lab)..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={inputStyle}
                />
                <button type="submit" style={btnSearch}>🔍</button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {results.length > 0 ? (
                    results.map((room) => (
                        <div key={room.id} style={resultCard(room.status)}>
                            <div style={{ fontWeight: 'bold', color: '#f8fafc' }}>{room.name}</div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '5px' }}>
                                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Cap: {room.capacity}</span>
                                <span style={statusText(room.status)}>{room.status}</span>
                            </div>
                        </div>
                    ))
                ) : (
                    searched && <p style={{ fontSize: '0.85rem', opacity: 0.6, textAlign: 'center' }}>Ruangan tidak ditemukan!</p>
                )}
            </div>
        </div>
    );
}

const inputStyle = { flex: 1, padding: '12px 16px', backgroundColor: '#0f172a', color: 'white', border: '1px solid #334155', borderRadius: '12px', fontSize: '0.9rem', outline: 'none' };
const btnSearch = { padding: '12px 18px', backgroundColor: '#38bdf8', border: 'none', borderRadius: '12px', cursor: 'pointer', fontSize: '1.1rem' };
const resultCard = (status) => ({ padding: '15px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '12px', borderLeft: `4px solid ${status === 'Available' ? '#4ade80' : '#f87171'}`, transition: '0.2s' });
const statusText = (status) => ({ fontSize: '0.7rem', fontWeight: 'bold', color: status === 'Available' ? '#4ade80' : '#f87171', textTransform: 'uppercase' });

export default SearchRoom;