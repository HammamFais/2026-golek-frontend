export interface Room {
    id: number;
    name: string;
    capacity: number;
    status: 'Available' | 'Occupied';
}

export interface Customer {
    id: number;
    name: string;
    email: string;
}

export interface Reservation {
    id: number;
    roomId: number;
    customerId: number;
    customerName: string; // Biar gampang nampilin di tabel
    roomName: string;
    status: 'Pending' | 'Confirmed' | 'Rejected';
    reservationDate: string;
}