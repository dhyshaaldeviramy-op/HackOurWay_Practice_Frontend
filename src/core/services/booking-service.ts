import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../app/Environment/environment';
@Injectable({
  providedIn: 'root',
})
export class BookingService {
  constructor(private http: HttpClient) {}

  createBooking(data: any) {
    const token = localStorage.getItem('token');

    return this.http.post(`${environment.apiUrl}/Booking`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      responseType: 'text', // ✅ MUST BE HERE
    });
  }

  cancelBooking(id: number) {
    return this.http.put(
      `${environment.apiUrl}/Booking/cancel/${id}`,
      {},
      { responseType: 'text' },
    );
  }
  // Get bookings by user
  getUserBookings(userId: number) {
    const token = localStorage.getItem('token');

    return this.http.get(`${environment.apiUrl}/Booking/user/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
