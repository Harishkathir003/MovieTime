import "./Movies.css";
import jailer2 from "../assets/jailer.avif"
import leo from "../assets/leo.avif"
import anbil_avan from "../assets/anbil avan.avif"

function Movies(){
    return(
        <div className="movies-pages">
            <nav className="navbar">
                <h2 className="logo">DISTRICT</h2>
            </nav>

            <section className="hero">
                <h1>it's Movie Time</h1>
                <p>Book your Favourite movie tickets.</p>
            </section>
            
                 <section className="movie-section" id="movies">
        <p className="tagline">NOW SHOWING</p>
        <h2>Discover Movies</h2>
        <p className="description">
          Your next favourite movie is waiting.
        </p>

        <div className="movie-container">
          <div className="movie-card">
            <div className="movie-image">
                <img src={leo} alt="" />
            </div>
            <h3>Leo</h3>
            <p>Action / Thriller</p>
            <button>Book Tickets</button>
          </div>

          <div className="movie-card">
            <div className="movie-image">
                <img src={jailer2} alt="" />
            </div>
            <h3>Jailer 2</h3>
            <p>Action / Drama</p>
            <button>Book Tickets</button>
          </div>

          <div className="movie-card">
            <div className="movie-image">
                <img src={anbil_avan} alt="" />
            </div>
            <h3>Anbil Avan</h3>
            <p>Action / Thriller</p>
            <button>Book Tickets</button>
          </div>
        </div>
      </section>
        </div>
    )
}

export default Movies;