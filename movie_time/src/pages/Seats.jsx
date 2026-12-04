
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../App.css";

function Seats() {
    const location = useLocation();
    const navigate = useNavigate();

    const { movie, selectedDate, selectedTime } = location.state || {};

    const [selectedSeats, setSelectedSeats] = useState([]);

const bookedSeats = [3, 8, 14, 22];

const ticketPrice = 150;
const totalPrice = selectedSeats.length * ticketPrice;

const handleSeatClick = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return;

    setSelectedSeats((prevSeats) => {
        if (prevSeats.includes(seatNumber)) {
            return prevSeats.filter((seat) => seat !== seatNumber);
        }

        return [...prevSeats, seatNumber];
    });
};

    if (!movie) {
        return (
            <div className="app-container">
                <h2>Booking details not found</h2>
                <button onClick={() => navigate("/")}>
                    Back to Movies
                </button>
            </div>
        );
    }

    return (
        <div className="app-container">
            <header className="header">
                <h1>MovieTime</h1>
                <h2>Select Your Seats</h2>
            </header>

            <div className="seat-booking-container">

                <h3>{movie.title}</h3>
                <p>{selectedDate} | {selectedTime}</p>

                <div className="screen">
                    SCREEN THIS WAY
                </div>

                <div className="seats-container">
                    {Array.from({ length: 30 }, (_, index) => {
                        const seatNumber = index + 1;

                        const isSelected = selectedSeats.includes(seatNumber);
                        const ticketPrice = 150;
                        const totalPrice = selectedSeats.length * ticketPrice;
                        const isBooked = bookedSeats.includes(seatNumber);

                        return (
                            <button
                                key={seatNumber}
                                className={`seat ${
                                    isBooked
                                        ? "booked"
                                        : isSelected
                                        ? "selected"
                                        : ""
                                }`}
                                disabled={isBooked}
                                onClick={() => handleSeatClick(seatNumber)}
                            >
                                {seatNumber}
                            </button>
                        );
                    })}
                </div>

                <div className="seat-legend">
                    <span>⬜ Available</span>
                    <span>🟥 Selected</span>
                    <span>⬛ Booked</span>
                </div>
                
                <div className="booking-summary">
                    <p>Selected Seats: {selectedSeats.length}</p>

                    <p>Ticket Price: ₹{ticketPrice}</p>

                    <h3>Total Amount: ₹{totalPrice}</h3>
                </div>

                <button
                    className="book-button"
                    disabled={selectedSeats.length === 0}
                    onClick={() =>
                        navigate("/confirmation", {
                            state: {
                                movie,
                                selectedDate,
                                selectedTime,
                                selectedSeats
                            }
                        })
                    }
                >
                    Continue
                </button>

            </div>
        </div>
    );
}

export default Seats;
