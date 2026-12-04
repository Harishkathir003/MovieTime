import "./FetchUser.css";


function FetchUser({
    users,
    onEdit,
    onDelete
}) {

    return (

        <div className="fetch-user-container">

            <div className="fetch-user-table-wrapper">

                <table className="fetch-user-table">

                    <thead>

                        <tr>

                            <th>
                                ID
                            </th>


                            <th>
                                Username
                            </th>


                            <th>
                                Email
                            </th>


                            <th>
                                Role
                            </th>


                            <th className="text-center">
                                Action
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {
                            users.map((item, index) => (

                                <tr key={item.id || index}>

                                    <td className="user-id-col">
                                        {item.id || index + 1}
                                    </td>


                                    <td>
                                        {item.username}
                                    </td>


                                    <td>
                                        {item.email}
                                    </td>


                                    <td>
                                        <span className="user-role-badge">
                                            {item.role}
                                        </span>
                                    </td>


                                    <td>

                                        <div className="user-action-group">

                                            <button
                                                onClick={() => onEdit(item)}
                                                className="user-btn-update"
                                            >
                                                Update
                                            </button>


                                            <button
                                                onClick={() => onDelete(item)}
                                                className="user-btn-delete"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>

        </div>

    );
}

export default FetchUser;


// common
    //layout - navbar,footer,sidebar
// pages
   // uselist - file
   // productlist - file
// component
   // user_component - AddUser,FetchUser,Update,Delete
// service
   // user - userApi.js
