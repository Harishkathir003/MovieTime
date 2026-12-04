import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import "../App.css";

function Confirmation() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        movie,
        selectedDate,
        selectedTime,
        selectedSeats,
        totalAmount
    } = location.state || {};

    if (!movie) {
        return (
            <div className="app-container">
                <h2>Booking Details Not Found</h2>
                <button
                    className="book-button"
                    onClick={() => navigate("/")}
                >
                    Back to Movies
                </button>
            </div>
        );
    }

    const bookingId = "MT" + Date.now();

    const qrData = JSON.stringify({
        bookingId,
        movie: movie.title,
        date: selectedDate,
        time: selectedTime,
        seats: selectedSeats
    });

    return (
        <div className="confirmation-container">

            <div className="confirmation-card">

                <h1>MovieTime</h1>

                <h2>Booking Confirmed!</h2>

                <p className="success-message">
                    Your tickets have been booked successfully.
                </p>

                <div className="ticket-details">
                    <h3>{movie.title}</h3>

                    <p>Booking ID: {bookingId}</p>
                    <p>Date: {selectedDate}</p>
                    <p>Show Time: {selectedTime}</p>
                    <p>Seats: {selectedSeats?.join(", ")}</p>
                    <p>Total Amount: ₹{totalAmount}</p>
                </div>

                <div className="qr-container">
                    <QRCodeSVG
                        value={qrData}
                        size={200}
                        level="H"
                    />

                    <p>Scan your ticket QR Code</p>
                </div>

                <button
                    className="book-button"
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </button>

            </div>

        </div>
    );
}

export default Confirmation;