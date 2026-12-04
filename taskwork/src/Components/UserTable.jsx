import React from "react";
import './UserTable.css'

function UserTable({ users }) {
    // console.log("comp",users)

    return (

        

        <div className="table-container">

            <table>

                <thead>

                    <tr>
                        <th>S.No</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Role</th>
                    </tr>

                </thead>

                <tbody>

                    {users.length === 0 ? (

                        <tr>
                            <td
                                colSpan="5"
                                className="no-data"
                            >
                                No users found
                            </td>
                        </tr>

                    ) : (

                        users.map((user, index) => (

                            <tr key={user.id}>
 {/* {console.log('users',user)} */}
                                <td>{user.id}</td>          
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>{user.mobile}</td>
                                <td>{user.role}</td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
}

export default UserTable;