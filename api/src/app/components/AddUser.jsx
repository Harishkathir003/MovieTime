import { useState } from "react";
import "./AddUser.css";


function AddUser({
    onSubmit,
    onClose
}) {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        role: ""
    });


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

        <div className="add-user-modal-overlay">

            <div className="add-user-modal-card">


                {/* HEADER */}

                <div className="add-user-modal-header">

                    <h2>
                        Add User
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="add-user-close-btn"
                    >
                        ×
                    </button>

                </div>


                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="add-user-form"
                >

                    <div className="add-user-field">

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
                            className="add-user-input"
                        />

                    </div>


                    <div className="add-user-field">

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
                            className="add-user-input"
                        />

                    </div>


                    <div className="add-user-field">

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
                            className="add-user-input"
                        />

                    </div>


                    {/* BUTTONS */}

                    <div className="add-user-actions">

                        <button
                            type="button"
                            onClick={onClose}
                            className="add-user-btn-cancel"
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="add-user-btn-submit"
                        >
                            Submit
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
}

export default AddUser;
