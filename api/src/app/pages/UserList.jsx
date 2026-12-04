import { useEffect, useState } from "react";

import FetchUser from "../components/FetchUser";
import AddUser from "../components/AddUser";
import UpdateUser from "../components/UpdateUser";
import "./UserList.css";

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} from "../api/userApi";


function UserList() {

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [selectedUser, setSelectedUser] = useState(null); 


    // ==========================
    // FETCH USERS
    // ==========================

    const fetchUsers = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await getUsers(); 

            setUsers(
                Array.isArray(response)
                    ? response
                    : response.data || []
            );

        }
        catch (error) {

            console.log(error);

            setError("Unable to fetch users");

        }
        finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchUsers();

    }, []);


    // ==========================
    // ADD
    // ==========================

    const handleAdd = () => {

        setSelectedUser(null);

        setShowForm(true);

    };


    // ==========================
    // UPDATE
    // ==========================

    const handleEdit = (user) => {

        setSelectedUser(user);

        setShowForm(true);

    };


    // ==========================
    // SUBMIT
    // ==========================

    const handleSubmit = async (formData) => {

        try {

            if (selectedUser) {

                await updateUser(
                    selectedUser.id,
                    formData
                );

            }
            else {

                await createUser(formData);

            }


            setShowForm(false);

            setSelectedUser(null);

            fetchUsers();

        }
        catch (error) {

            console.log(error);

            setError("Operation failed");

        }

    };


    // ==========================
    // DELETE
    // ==========================

    const handleDelete = async (user) => {

        const confirmDelete = window.confirm(
            `Delete ${user.username}?`
        );

        if (!confirmDelete) {
            return;
        }


        try {

            await deleteUser(user.id);

            fetchUsers();

        }
        catch (error) {

            console.log(error);

            setError("Unable to delete user");

        }

    };


    return (

        <div>

            {/* HEADER */}

            <div className="user-list-header">

                <div>

                    <h1 className="user-list-title">
                        User List
                    </h1>

                    <p className="user-list-subtitle">
                        Manage all users
                    </p>

                </div>


                <button
                    onClick={handleAdd}
                    className="user-list-add-btn"
                >
                    + Add User
                </button>

            </div>


            {/* ERROR */}

            {
                error && (

                    <div className="user-list-error">
                        {error}
                    </div>

                )
            }


            {/* LOADING */}

            {
                loading ? (

                    <div className="user-list-loading">
                        Loading users...
                    </div>

                ) : users.length === 0 ? (

                    <div className="user-list-empty">
                        No users found
                    </div>

                ) : (

                    <FetchUser
                        users={users}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />

                )
            }


            {/* FORM */}

            {
                showForm && (
                    selectedUser ? (
                        <UpdateUser
                            user={selectedUser}
                            onSubmit={handleSubmit}
                            onClose={() => {
                                setShowForm(false);
                                setSelectedUser(null);
                            }}
                        />
                    ) : (
                        <AddUser
                            onSubmit={handleSubmit}
                            onClose={() => {
                                setShowForm(false);
                                setSelectedUser(null);
                            }}
                        />
                    )
                )
            }

        </div>

    );
}

export default UserList;
