import "./Navbar.css";


function Navbar() {

    return (

        <nav className="navbar">

            <div className="navbar-container">

                <div className="navbar-brand">

                    <div className="navbar-logo">
                        A
                    </div>

                    <h1 className="navbar-title">
                        Admin Dashboard
                    </h1>

                </div>


                <div className="navbar-user">

                    <div className="navbar-user-avatar">
                        M
                    </div>

                    <span className="navbar-user-name">
                        Admin
                    </span>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;
