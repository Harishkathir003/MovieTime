import { useState } from "react";
import UserList from "./app/pages/UserList";
import ProductList from "./app/pages/ProductList";
import Navbar from "./app/components/Navbar";
import Sidebar from "./app/components/Sidebar";
import "./App.css";


function App() {

    const [activePage, setActivePage] = useState("users");


    const renderPage = () => {

        if (activePage === "users") {

            return <UserList />;

        }


        if (activePage === "products") {

            return <ProductList />;

        }


        return <UserList />;

    };


    return (

        <div className="app-container">


            {/* NAVBAR */}

            <Navbar />


            {/* SIDEBAR */}

            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
            />


            {/* MAIN CONTENT */}

            <main className="main-content">

                <div className="content-container">

                    {renderPage()}

                </div>

            </main>

        </div>

    );
}

export default App;
