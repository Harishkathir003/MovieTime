const API_URL = "http://127.0.0.1:8000/api/movies/";

export const getMovies = async () => {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch movies");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
};