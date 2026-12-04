
import React, { useState, useEffect } from "react";
import { getMovies } from "../services/movieService";
import "../App.css";

import leo from "../assets/leoo.jpg";
import anbil_avan from "../assets/anbilavan.jfif";
import jailer2 from "../assets/jailer1.jpg";
import { useNavigate } from "react-router-dom";
import { signupUser, loginUser, logoutUser } from "../services/authService";

const posterImages = {
    "Leo": leo,
    "Anbil Avan": anbil_avan,
    "Jailer 2": jailer2
};

function Movies() {
    const [movies, setMovies] = useState([]);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentBanner, setCurrentBanner] = useState(0);
    const [authMessage, setAuthMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [authType, setAuthType] = useState("");
    const [authUser, setAuthUser] = useState(() => {
    const savedUser = localStorage.getItem("authUser");
    return savedUser ? JSON.parse(savedUser) : null;
});

    const navigate = useNavigate();

    useEffect(() => {
        const fetchMovies = async () => {
            const data = await getMovies();
            setMovies(data);
        };

        fetchMovies();
    }, []);

    const banners = [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4PTOaOws7LW6i9nIFl4l9tpp9rHEbZd_n0L9c9irs-g&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXuUC_P9VjXH5-wkq85xtIzS8_XCJR6G6ct6ISLIu3-g&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSksPfoIknI1n8NZ2Rvab0ymdsurxqIV1FsewHEOEdrGg&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ21W4VYWC_fR0solXNsdspgaqeAjHZr1yXpr5gtRsjYw&s=10"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % banners.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const handleAuthSubmit = async (e) => {
    e.preventDefault();

    setAuthMessage("");
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    try {
        if (authType === "signup") {

            if (password !== confirmPassword) {
                throw new Error("Passwords do not match");
            }

           const data = await signupUser(fullName, email, password);
           setAuthUser(data.user);

            alert("Account created successfully!");

        } else {

           const data = await loginUser(email, password);
           setAuthUser(data.user);

            alert("Login successful!");
        }

        // Success aana popup close aagum
        setAuthMessage("");
        setAuthType("");

    } catch (error) {

        setAuthMessage(error.message);

    } finally {

        setIsSubmitting(false);
    }
};

    const handleLogout = async () => {
    try {
        await logoutUser();

        setAuthUser(null);

        alert("Logged out successfully!");

    } catch (error) {
        alert(error.message);
    }
};

    const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="app-container">

            <header className="header">

                <div className="header-top">
                    <h1>MovieTime</h1>

                    <div className="header-actions">
                        {authUser ? (
    <button
        className="login-button"
        onClick={handleLogout}
    >
        Logout
    </button>
) : (
    <button
        className="login-button"
        onClick={() => {
            setAuthType("login");
            setAuthMessage("");
        }}
    >
        Login
    </button>
)}

{!authUser && (
<button
    className="signup-button"
    onClick={() => {
        setAuthType("signup");
        setAuthMessage("");
    }}
>
    Sign Up
</button>
)}
                     
   {searchOpen && (
    <input
    type="text"
    className="movie-search-input"
    placeholder="Search movies..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    autoFocus
   />
   )}

<button
    className="search-icon-button"
    onClick={() => {
    setSearchOpen(!searchOpen);
    setSearchTerm("");
    }}
    aria-label="Search movies"
>
   <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
    </svg>
    </button>
    </div>
    </div>

    <h2>Discover Movies</h2>
            </header>

            {authType && (
    <div className="auth-overlay">
        <div className="auth-modal">

            <button
                className="auth-close"
                onClick={() => {
                    setAuthType("");
                    setAuthMessage("");
                }}
            >
                ×
            </button>

            <h2>{authType === "signup" ? "Create Account" : "Login"}</h2>

            <form onSubmit={handleAuthSubmit}>

                {authType === "signup" && (
                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        required
                    />
                )}

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    required
                />

                {authType === "signup" && (
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        required
                    />
                )}

                {authMessage && (
                    <p className="auth-error">{authMessage}</p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Please wait..." : authType === "signup" ? "Sign Up" : "Login"}
                </button>

            </form>

            <p>
                {authType === "signup" ? "Already have an account?" : "New to MovieTime?"}

                <button
                    onClick={() => {
                        setAuthType(authType === "signup" ? "login" : "signup");
                        setAuthMessage("");
                    }}
                >
                    {authType === "signup" ? "Login" : "Sign Up"}
                </button>
            </p>

        </div>
    </div>
)}

            <div className="movie-banner">
                <img
                    src={banners[currentBanner]}
                    alt="Movie Banner"
                />
            </div>

            <div className="movie-container">

                {filteredMovies.length > 0 ? (
                    filteredMovies.map((movie) => (
                        <div className="movie-card" key={movie.id}>

                            <div className="poster-container">
                                <img
                                    className="movie-poster"
                                    src={posterImages[movie.title] || movie.poster}
                                    alt={movie.title}
                                />
                            </div>

                            <div className="movie-details">
                                <h3>{movie.title}</h3>

                                <p className="movie-genre">
                                    {movie.genre}
                                </p>

                                <p className="movie-description">
                                    {movie.description}
                                </p>

                                <p className="movie-duration">
                                    {movie.duration} minutes
                                </p>

                                <button
                                    className="book-button"
                                    onClick={() =>
                                        navigate("/booking", { state: { movie } })
                                    }
                                >
                                    Book Tickets
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="no-movies">
                        No movies found.
                    </p>
                )}

            </div>
        </div>
    );
}

export default Movies;
