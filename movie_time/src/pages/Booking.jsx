
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../App.css";

function Booking() {
    const location = useLocation();
    const navigate = useNavigate();
    const movie = location.state?.movie;

    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const showTimes = ["10:00 AM", "1:30 PM", "4:30 PM", "7:30 PM"];

    if (!movie) {
        return (
            <div className="app-container">
                <h2>Movie not selected</h2>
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
                <h2>Book Tickets</h2>
            </header>

            <div className="movie-card">
                <div className="movie-details">
                    <h3>{movie.title}</h3>
                    <p className="movie-genre">{movie.genre}</p>
                    <p>{movie.duration} minutes</p>

                    <h3>Select Date</h3>
                    <input
                        type="date"
                        value={selectedDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />

                    <h3>Select Show Time</h3>

                    <div className="show-times">
                        {showTimes.map((time) => (
                            <button
                                key={time}
                                className={selectedTime === time ? "show-time-active" : ""}
                                onClick={() => setSelectedTime(time)}
                            >
                                {time}
                            </button>
                        ))}
                    </div>

                    <button
                        className="book-button"
                        disabled={!selectedDate || !selectedTime}
                        onClick={() =>
                            navigate("/seats", {
                                state: { movie, selectedDate, selectedTime }
                            })
                        }
                    >
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Booking;
