import { useEffect, useState } from "react";
import "./UpdateUser.css";


function UpdateUser({
    user,
    onSubmit,
    onClose
}) {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        role: ""
    });


    useEffect(() => {

        if (user) {

            setFormData({
                username: user.username || "",
                email: user.email || "",
                role: user.role || ""
            });

        }

    }, [user]);


    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });

    };


    const handleSubmit = (event) => {

        event.preventDefault();

        onSubmit(formData);

    };


    return (

        <div className="update-user-modal-overlay">

            <div className="update-user-modal-card">


                {/* HEADER */}

                <div className="update-user-modal-header">

                    <h2>
                        Update User
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="update-user-close-btn"
                    >
                        ×
                    </button>

                </div>


                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="update-user-form"
                >

                    <div className="update-user-field">

                        <label>
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter Username"
                            required
                            className="update-user-input"
                        />

                    </div>


                    <div className="update-user-field">

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter Email"
                            required
                            className="update-user-input"
                        />

                    </div>


                    <div className="update-user-field">

                        <label>
                            Role
                        </label>

                        <input
                            type="text"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            placeholder="Enter Role"
                            required
                            className="update-user-input"
                        />

                    </div>


                    {/* BUTTONS */}

                    <div className="update-user-actions">

                        <button
                            type="button"
                            onClick={onClose}
                            className="update-user-btn-cancel"
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="update-user-btn-submit"
                        >
                            Update
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
}

export default UpdateUser;
