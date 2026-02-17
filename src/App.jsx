import React, { useState, useEffect } from 'react';
import api from './api/axiosInstance';
import SearchRoom from './SearchRoom';
import Reports from './Reports';

function App() {
    const [rooms, setRooms] = useState([]);
    const [view, setView] = useState('list');
    const [newRoom, setNewRoom] = useState({ name: '', capacity: '', status: 'Available' });
    const [editingRoom, setEditingRoom] = useState(null);

    const loadRooms = async () => {
        try {
            const res = await api.get('/Rooms');
            setRooms(res.data);
        } catch (err) {
            console.error("Gagal ambil data!", err);
        }
    };

    const handleAddRoom = async (e) => {
        e.preventDefault();
        try {
            await api.post('/Rooms', { ...newRoom, capacity: parseInt(newRoom.capacity) });
            alert("Ruangan Berhasil Ditambahkan!");
            setNewRoom({ name: '', capacity: '', status: 'Available' });
            setView('list');
            setTimeout(() => loadRooms(), 500);
        } catch (err) {
            console.error("Gagal tambah!", err);
        }
    };

    const handleUpdateStatus = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/Rooms/${editingRoom.id}`, {
                id: editingRoom.id,
                name: editingRoom.name,
                capacity: parseInt(editingRoom.capacity),
                status: editingRoom.status
            });
            alert("Informasi Ruangan Berhasil Diperbarui!");
            setEditingRoom(null);
            setView('list');
            setTimeout(() => loadRooms(), 800);
        } catch (err) {
            console.error("Gagal update!", err);
            alert("Gagal update data!");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Yakin mau hapus ruangan ini, Lek?")) {
            try {
                await api.delete(`/Rooms/${id}`);
                setTimeout(() => loadRooms(), 300);
            } catch (err) {
                console.error("Gagal hapus!", err);
            }
        }
    };

    useEffect(() => {
        loadRooms();
    }, []);

    return (
        <div style={{ backgroundColor: '#1a202c', minHeight: '100vh', width: '100vw', color: 'white', fontFamily: 'sans-serif' }}>
            <nav style={{ padding: '20px', backgroundColor: '#2d3748', display: 'flex', gap: '15px', alignItems: 'center', width: '100%', boxSizing: 'border-box' }}>
                <h2 style={{ margin: 0, color: '#63b3ed', marginRight: '20px' }}>GO-LEK PENS</h2>
                <button onClick={() => { setView('list'); setEditingRoom(null); }} style={navBtn}>Daftar Ruangan</button>
                <button onClick={() => setView('search')} style={navBtn}>Cari (Fitur 6)</button>
                <button onClick={() => setView('report')} style={navBtn}>Laporan (Fitur 7)</button>
            </nav>

            <main style={{ padding: '30px', width: '100%', boxSizing: 'border-box' }}>
                {view === 'list' && !editingRoom && (
                    <div style={{ width: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', width: '100%' }}>
                            <h3>Monitoring Ruangan Utama</h3>
                            <button onClick={() => setView('add')} style={{ backgroundColor: '#48bb78', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                                + Tambah Ruangan
                            </button>
                        </div>
                        <div style={{ overflowX: 'auto', width: '100%' }}>
                            <table border="1" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', borderColor: '#4a5568' }}>
                                <thead style={{ backgroundColor: '#2d3748' }}>
                                    <tr>
                                        <th style={tHead}>Nama Ruangan</th>
                                        <th style={tHead}>Kapasitas</th>
                                        <th style={tHead}>Status</th>
                                        <th style={tHead}>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rooms.map(room => (
                                        <tr key={room.id}>
                                            <td style={tCell}>{room.name}</td>
                                            <td style={tCell}>{room.capacity} Siswa</td>
                                            <td style={tCell}>
                                                <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', backgroundColor: room.status === 'Available' ? '#276749' : '#9b2c2c' }}>
                                                    {room.status}
                                                </span>
                                            </td>
                                            <td style={tCell}>
                                                <button onClick={() => setEditingRoom(room)} style={{ marginRight: '5px', color: '#63b3ed', background: 'none', border: '1px solid #63b3ed', cursor: 'pointer', padding: '5px 10px', borderRadius: '4px' }}>Edit</button>
                                                <button onClick={() => handleDelete(room.id)} style={{ color: '#fc8181', background: 'none', border: '1px solid #fc8181', cursor: 'pointer', padding: '5px 10px', borderRadius: '4px' }}>Hapus</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {editingRoom && (
                    <div style={{ maxWidth: '500px', backgroundColor: '#2d3748', padding: '30px', borderRadius: '12px', boxShadow: '0 10px 15px rgba(0,0,0,0.5)' }}>
                        <h3 style={{ borderBottom: '1px solid #4a5568', paddingBottom: '10px' }}>Edit Ruangan: {editingRoom.name}</h3>
                        <form onSubmit={handleUpdateStatus}>
                            <div style={{ marginBottom: '15px', marginTop: '10px' }}>
                                <label>Nama Ruangan:</label><br />
                                <input type="text" style={inputStyle} value={editingRoom.name} onChange={(e) => setEditingRoom({ ...editingRoom, name: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label>Kapasitas (Siswa):</label><br />
                                <input type="number" style={inputStyle} value={editingRoom.capacity} onChange={(e) => setEditingRoom({ ...editingRoom, capacity: e.target.value })} />
                            </div>
                            <button type="submit" style={{ backgroundColor: '#63b3ed', color: 'white', padding: '12px 25px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Simpan Perubahan</button>
                            <button type="button" onClick={() => setEditingRoom(null)} style={{ marginLeft: '10px', background: 'none', color: 'white', border: '1px solid white', padding: '12px', borderRadius: '5px' }}>Batal</button>
                        </form>
                    </div>
                )}

                {view === 'add' && (
                    <div style={{ maxWidth: '500px', backgroundColor: '#2d3748', padding: '30px', borderRadius: '12px' }}>
                        <h3>Tambah Ruangan Baru</h3>
                        <form onSubmit={handleAddRoom}>
                            <div style={{ marginBottom: '15px' }}>
                                <label>Nama Ruangan:</label><br />
                                <input type="text" required style={inputStyle} value={newRoom.name} onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label>Kapasitas (Siswa):</label><br />
                                <input type="number" required style={inputStyle} value={newRoom.capacity} onChange={(e) => setNewRoom({ ...newRoom, capacity: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '25px' }}>
                                <label>Status:</label><br />
                                <select style={inputStyle} value={newRoom.status} onChange={(e) => setNewRoom({ ...newRoom, status: e.target.value })}>
                                    <option value="Available">Available</option>
                                    <option value="Occupied">Occupied</option>
                                </select>
                            </div>
                            <button type="submit" style={{ backgroundColor: '#48bb78', color: 'white', padding: '12px 25px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Simpan</button>
                            <button type="button" onClick={() => setView('list')} style={{ marginLeft: '10px', background: 'none', color: 'white', border: '1px solid white', padding: '12px', borderRadius: '5px' }}>Batal</button>
                        </form>
                    </div>
                )}

                {view === 'search' && <SearchRoom />}
                {view === 'report' && <Reports />}
            </main>
        </div>
    );
}

const navBtn = { padding: '8px 15px', backgroundColor: '#4a5568', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' };
const tHead = { padding: '15px', borderBottom: '2px solid #4a5568' };
const tCell = { padding: '15px', borderBottom: '1px solid #4a5568' };
const inputStyle = { width: '100%', padding: '12px', marginTop: '8px', borderRadius: '6px', border: '1px solid #4a5568', backgroundColor: '#1a202c', color: 'white', boxSizing: 'border-box' };

export default App;