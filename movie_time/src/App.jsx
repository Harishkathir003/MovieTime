
import React from "react";
import { Routes, Route } from "react-router-dom";

import Movies from "./pages/Movies";
import Booking from "./pages/Booking";
import Seats from "./pages/Seats";
import Confirmation from "./pages/Confirmation";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Movies />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/seats" element={<Seats />} />
            <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
    );
}

export default App;
