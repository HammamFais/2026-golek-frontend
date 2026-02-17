import React, { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Terima props roomsData dari App.tsx
function Reports({ roomsData }) {
    const reportRef = useRef();

    // Logika Statistik Lokal (Tanpa API lagi biar Real-time!)
    const totalRooms = roomsData.length;
    const availableRooms = roomsData.filter(r => r.status === 'Available');
    const occupiedRooms = roomsData.filter(r => r.status === 'Occupied');

    const stats = [
        { status: 'Available', count: availableRooms.length, rooms: availableRooms.map(r => r.name) },
        { status: 'Occupied', count: occupiedRooms.length, rooms: occupiedRooms.map(r => r.name) }
    ];

    const downloadPDF = () => {
        const input = reportRef.current;
        html2canvas(input, { backgroundColor: '#0f172a', scale: 2 }).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save("Laporan_GOLEK_PENS_Realtime.pdf");
        });
    };

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ margin: 0, color: '#94a3b8', fontSize: '1.1rem' }}>Statistik Ruangan</h3>
                <button onClick={downloadPDF} style={btnDownloadSmall}>PDF</button>
            </div>

            <div ref={reportRef} style={{ background: 'rgba(30, 41, 59, 0.4)', padding: '20px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {stats.map((item, index) => (
                        <div key={index}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                                <span style={{ color: item.status === 'Available' ? '#4ade80' : '#f87171', fontWeight: 'bold' }}>{item.status}</span>
                                <span>{item.count}</span>
                            </div>

                            {/* Progress Bar yang bakal gerak otomatis */}
                            <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}>
                                <div style={{
                                    width: `${totalRooms > 0 ? (item.count / totalRooms) * 100 : 0}%`,
                                    height: '100%',
                                    backgroundColor: item.status === 'Available' ? '#4ade80' : '#f87171',
                                    borderRadius: '10px',
                                    transition: 'width 0.5s ease-in-out',
                                    boxShadow: `0 0 10px ${item.status === 'Available' ? 'rgba(74, 222, 128, 0.3)' : 'rgba(248, 113, 113, 0.3)'}`
                                }} />
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '10px' }}>
                                {item.rooms.map((name, i) => (
                                    <span key={i} style={miniTag}>{name}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const miniTag = { fontSize: '0.65rem', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '5px', color: '#64748b' };
const btnDownloadSmall = { backgroundColor: '#38bdf8', color: '#0f172a', border: 'none', padding: '4px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold' };

export default Reports;