import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";

import {
  getNotifications,
  markAsRead,
  deleteNotification,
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
    if (!window.confirm("Delete this notification?")) {
      return;
    }

    try {
      await deleteNotification(id);
      loadNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <Layout>
      <div className="notification-page">
      <div className="notification-header">
        <div className="notification-heading-block">
          <span className="notification-eyebrow">Notifications</span>
          <h2>
            <i className="bi bi-bell-fill me-2"></i>
            Activity Center
          </h2>
          <p>
            Stay informed about reminders, updates, and important actions that need your attention.
          </p>
        </div>
        <div className="notification-chip">{unreadCount} unread</div>
      </div>

      <div className="notification-panels">
        <div className="notification-summary-card">
          <div className="summary-icon">
            <i className="bi bi-envelope-paper"></i>
          </div>
          <div>
            <p>Activity center</p>
            <h3>{notifications.length} total updates</h3>
            <small>Keep your account actions and alerts organized.</small>
          </div>
        </div>

        <div className="notification-list-card">
          <div className="card-heading">
            <i className="bi bi-list-check"></i>
            Latest updates
          </div>

          <div className="notification-list">
            {notifications.length > 0 ? (
              notifications.map((item) => (
                <div className={`notification-item ${item.read ? "read" : "unread"}`} key={item.notificationId}>
                  <div className="notification-main">
                    <div className="notification-icon">
                      <i className={`bi ${item.read ? "bi-check2-circle" : "bi-info-circle-fill"}`}></i>
                    </div>
                    <div>
                      <div className="notification-message">{item.message}</div>
                      <div className="notification-meta">{item.createdAt}</div>
                    </div>
                  </div>

                  <div className="notification-actions">
                    <span className={`notification-status ${item.read ? "status-read" : "status-unread"}`}>
                      {item.read ? "Read" : "Unread"}
                    </span>

                    {!item.read && (
                      <button className="action-btn mark" onClick={() => handleRead(item.notificationId)}>
                        <i className="bi bi-check2"></i>
                      </button>
                    )}

                    <button className="action-btn delete" onClick={() => handleDelete(item.notificationId)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="notification-empty">
                <i className="bi bi-bell-slash"></i>
                <h5>No notifications yet</h5>
                <p>Your important account updates will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    </Layout>
  );
}

export default Notification;