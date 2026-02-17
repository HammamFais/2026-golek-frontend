import React, { useState, useEffect, useRef } from 'react';
import api from './api/axiosInstance';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function Reports() {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const reportRef = useRef(); // Referensi untuk area yang mau dicetak

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const response = await api.get('/Rooms/report/status');
                setReport(response.data);
            } catch (error) {
                console.error("Gagal ambil data, King!", error);
            } finally {
                setLoading(false);
            }
        };
        fetchReport();
    }, []);

    const downloadPDF = () => {
        const input = reportRef.current;
        html2canvas(input, { backgroundColor: '#1a202c' }).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save("Laporan_GOLEK_PENS.pdf");
        });
    };

    if (loading) return <p style={{ padding: '20px', color: 'white' }}>Sedang memuat data...</p>;
    if (!report) return <p style={{ padding: '20px', color: 'white' }}>Data tidak ditemukan</p>;

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: 'white', margin: 0 }}>📊 Laporan Status Ruangan (Fitur 7)</h2>
                <button onClick={downloadPDF} style={{ padding: '10px 20px', backgroundColor: '#63b3ed', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
                    📥 Download PDF
                </button>
            </div>

            <div ref={reportRef} style={{ padding: '20px', backgroundColor: '#1a202c', borderRadius: '12px' }}>
                <p style={{ fontSize: '18px', color: 'white', marginBottom: '20px' }}>Total: <strong>{report.totalRooms} Ruangan</strong></p>
                <div style={{ display: 'flex', gap: '20px' }}>
                    {report.details && report.details.map((item, index) => (
                        <div key={index} style={{ 
                            padding: '20px', borderRadius: '12px', minWidth: '200px',
                            backgroundColor: item.status === 'Available' ? '#e6fffa' : '#fff5f5',
                            color: '#1a202c', boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
                        }}>
                            <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ddd' }}>{item.status}</h3>
                            <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0' }}>{item.count} Ruangan</p>
                            <ul style={{ paddingLeft: '20px', fontSize: '14px' }}>
                                {item.rooms && item.rooms.map((name, i) => <li key={i}>{name}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Reports;