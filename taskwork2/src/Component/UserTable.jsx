function userTable ({user}) {
    return(
        <div className="table_container">
            <table>
                <thead>
                    <tr>
                        <td>S.No</td>
                        <td>name</td>
                        <td>email</td>
                        <td>mobile</td>
                        <td>role</td>
                    </tr>
                </thead>
                <tbody>
                    {user.length === 0 ?(
                        <tr>
                            <td colSpan={5} >No data found</td>
                        </tr>
                    ):(
                        user.map((user)=>{
                            <tr key = {user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.mobile}</td>
                                <td>{user.role}</td>
                            </tr>
                        })
                    )}
                </tbody>
            </table>
        </div>
    )
}
export default userTable;