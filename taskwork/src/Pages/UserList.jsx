import React, { useState,useEffect } from "react";
import UserTable from "../Components/UserTable";
import AddUser from "../Components/AddUser";
import './UserList.css'
import { Link } from 'react-router-dom';


function UserList() {

    const [users, setUsers] = useState([]);

    const [showForm, setShowForm] = useState(false);

    const user_data = [
    {
        id : 1,
        username : "arjun",
        email : "arjun@gmail.com",
        role : "developer",
        mobile : 6385868812
    },

    {
        id : 2,
        username : "arjun",
        email : "arjun@gmail.com",
        role : "developer",
        mobile : 6385868812
    },

    {
        id : 3,
        username : "arjun",
        email : "arjun@gmail.com",
        role : "developer",
        mobile : 6385868812
    }]

   useEffect(() => {

    setTimeout(() => {
        setUsers(user_data);
    }, 2000);

}, []);



    // const fetchUserData = () => 




    const handleAddUser = (userData) => {

        const newUser = {
            id: users.length + 1,
            ...userData
        };

        setUsers([
            ...users,
            newUser
        ]);

        setShowForm(false);
    };


    return (

        <div className="page-container">

            {!showForm ? (

                <>
                    <div className="page-header">

                        <h2>User List</h2>

                        <button
                            className="add-button"
                            onClick={() => setShowForm(true)}
                        >
                            + Add User
                        </button>
                        <Link to = "/Accordian">Accordian</Link>

                    </div>
{/* {console.log("users",users)} */}
                    <UserTable users={users} />
                </>

            ) : (

                <AddUser
                    onSubmit={handleAddUser}
                    onCancel={() => setShowForm(false)}
                />

            )}

        </div>
    );
}

export default UserList;