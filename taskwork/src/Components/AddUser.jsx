import React, { useState } from "react";
import './AddUser.css'

function AddUser({ onSubmit, onCancel }) {
//  console.log("onsubmit",onSubmit);
//  console.log("oncancel",onCancel);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        mobile: "",
        role: ""
    });


    const handleChange = (event) => {

        // const { name, value } = event.target;
 const name = event.target.name;
//  console.log('name',name);
 const value = event.target.value;
//  console.log('value',value)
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
 

        <div className="form-container">
            {console.log({formData})}

            <div className="form-header">

                <h2>Add User</h2>

                <button
                    className="back-button"
                    onClick={onCancel}
                >
                    ← Back
                </button>

            </div>


            <form onSubmit={handleSubmit}>

                <div className="form-group">

                    <label>
                        Username
                    </label>

                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter username"
                        required
                    />

                </div>


                <div className="form-group">

                    <label>
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                        required
                    />

                </div>


                <div className="form-group">

                    <label>
                        Mobile
                    </label>

                    <input
                        type="text"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="Enter mobile"
                        required
                    />

                </div>


                <div className="form-group">

                    <label>
                        Role
                    </label>

                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                    >

                        <option value="">
                            Select Role
                        </option>

                        <option value="Admin">
                            Admin
                        </option>

                        <option value="User">
                            User
                        </option>

                        <option value="Manager">
                            Manager
                        </option>

                    </select>

                </div>


                <div className="form-actions">

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="submit-button"
                    >
                        Submit
                    </button>

                </div>

            </form>

        </div>
    );
}

export default AddUser;