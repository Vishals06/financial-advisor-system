import { useEffect, useState } from "react";

import {
    getNotifications,
    markAsRead,
    deleteNotification
} from "../../services/notificationService";

import "../../CSS/Notification.css";

function Notification() {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {

        try {

            const data = await getNotifications();
            setNotifications(data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleRead = async (id) => {

        try {

            await markAsRead(id);

            loadNotifications();

        } catch (error) {

            console.log(error);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete Notification?")) {
            return;
        }

        try {

            await deleteNotification(id);

            loadNotifications();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container-fluid notification-page py-4">

            <div className="notification-header mb-4">

                <h2>
                    <i className="bi bi-bell-fill me-2"></i>
                    Notifications
                </h2>

                <p className="text-muted mb-0">
                    View and Manage Your Notifications
                </p>

            </div>

            <div className="card notification-card shadow-sm">

                <div className="card-header bg-primary text-white">

                    <h5 className="mb-0">
                        <i className="bi bi-envelope-fill me-2"></i>
                        Notification List
                    </h5>

                </div>

                <div className="card-body">

                    <div className="table-responsive">
                                                <table className="table table-hover align-middle">

                            <thead className="table-primary">

                                <tr>
                                    <th>Message</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th width="180">Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                {notifications.length > 0 ? (

                                    notifications.map((item) => (

                                        <tr key={item.notificationId}>

                                            <td className="fw-semibold">
                                                {item.message}
                                            </td>

                                            <td>{item.createdAt}</td>

                                            <td>

                                                <span
                                                    className={`badge ${
                                                        item.read
                                                            ? "bg-success"
                                                            : "bg-warning text-dark"
                                                    }`}
                                                >
                                                    {item.read ? "Read" : "Unread"}
                                                </span>

                                            </td>

                                            <td>

                                                {!item.read && (

                                                    <button
                                                        className="btn btn-success btn-sm me-2"
                                                        onClick={() =>
                                                            handleRead(item.notificationId)
                                                        }
                                                    >
                                                        <i className="bi bi-check-circle"></i>
                                                    </button>

                                                )}

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        handleDelete(item.notificationId)
                                                    }
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            className="text-center text-muted py-4"
                                        >
                                            No Notifications Found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Notification;  