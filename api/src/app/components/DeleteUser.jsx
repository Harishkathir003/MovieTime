function DeleteUser({
    user,
    onConfirm,
    onClose
}) {

    if (!user) return null;


    const handleConfirm = () => {

        onConfirm(user);

    };


    return (

        <div className="modal-overlay">

            <div className="modal-card">


                {/* HEADER */}

                <div className="modal-header">

                    <h2>
                        Delete User
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="modal-close-btn"
                    >
                        ×
                    </button>

                </div>


                {/* CONTENT */}

                <div className="modal-body">

                    <p className="delete-confirm-text">
                        Are you sure you want to delete <strong>{user.username}</strong>?
                    </p>


                    {/* BUTTONS */}

                    <div className="modal-footer">

                        <button
                            type="button"
                            onClick={onClose}
                            className="btn-cancel"
                        >
                            Cancel
                        </button>


                        <button
                            type="button"
                            onClick={handleConfirm}
                            className="btn-delete"
                        >
                            Delete
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default DeleteUser;
