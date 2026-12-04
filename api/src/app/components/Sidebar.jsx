import "./Sidebar.css";


function Sidebar({ activePage, setActivePage }) {

    const menuItems = [
        {
            name: "User List",
            value: "users"
        },
        {
            name: "Products List",
            value: "products"
        },
        {
            name: "Category List",
            value: "category"
        }
    ];


    return (

        <aside className="sidebar">

            <div className="sidebar-header">

                <p className="sidebar-header-text">
                    Management
                </p>

            </div>


            <div className="sidebar-menu">

                {
                    menuItems.map((item) => {

                        const active = activePage === item.value;
                        // const a = 5===5;

                        return (

                            <button
                                key={item.value}
                                onClick={() => setActivePage(item.value)}
                                className={`sidebar-button ${active ? "active" : ""}`}
                            >
                                {item.name}
                            </button>

                        );

                    })
                }

            </div>

        </aside>

    );
}

export default Sidebar;
