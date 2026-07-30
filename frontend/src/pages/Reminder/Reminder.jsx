import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";

import {
  getReminders,
  addReminder,
  markAsPaid,
  deleteReminder,
} from "../../services/reminderService";

import "../../CSS/Reminder.css";

function Reminder() {
  const [reminders, setReminders] = useState([]);

  const [reminder, setReminder] = useState({
    title: "",
    amount: "",
    dueDate: "",
    type: "",
  });

  useEffect(() => {
    loadReminders();
  }, []);

  const loadReminders = async () => {
    try {
      const data = await getReminders();
      setReminders(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const activeReminders = reminders.filter((item) => item.status !== "PAID");
  const paidReminders = reminders.filter((item) => item.status === "PAID");

  const handleChange = (e) => {
    setReminder({
      ...reminder,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addReminder(reminder);
      alert("Reminder Added Successfully");

      setReminder({
        title: "",
        amount: "",
        dueDate: "",
        type: "",
      });

      loadReminders();
    } catch (error) {
      console.log(error);
      alert("Failed to Add Reminder");
    }
  };

  const handlePaid = async (id) => {
    try {
      await markAsPaid(id);
      alert("Marked as Paid");
      loadReminders();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete Reminder?")) {
      return;
    }

    try {
      await deleteReminder(id);
      alert("Reminder Deleted");
      loadReminders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      <div className="reminder-page">
      <div className="reminder-header">
        <div className="reminder-heading-block">
          <span className="reminder-eyebrow">Reminder</span>
          <h2>
            <i className="bi bi-bell-fill me-2"></i>
            Reminder management
          </h2>
          <p>Keep every bill, EMI, credit card, and subscription in sync.</p>
        </div>
        <div className="reminder-header-badges">
          <span className="reminder-pill">Planner vibe</span>
          <span className="reminder-pill subtle">{activeReminders.length} active</span>
        </div>
      </div>

      <div className="reminder-hero-card">
        <div className="reminder-hero-content">
          <div>
            <span className="reminder-pill">Control center</span>
            <h3>Stay ahead of every due date.</h3>
            <p>Create reminders, settle dues, and keep your finances feeling calm and organized.</p>
          </div>

          <div className="reminder-hero-stats">
            <div className="reminder-stat-card">
              <span className="reminder-stat-label">Active</span>
              <strong>{activeReminders.length}</strong>
              <small>pending</small>
            </div>
            <div className="reminder-stat-card">
              <span className="reminder-stat-label">Paid</span>
              <strong>{paidReminders.length}</strong>
              <small>completed</small>
            </div>
            <div className="reminder-stat-card">
              <span className="reminder-stat-label">Total</span>
              <strong>{reminders.length}</strong>
              <small>tracked</small>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-xl-4 col-lg-5">
          <div className="reminder-card">
            <div className="reminder-card-header">
              <i className="bi bi-plus-circle me-2"></i>
              Add new reminder
            </div>
            <div className="reminder-card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-12 mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      name="title"
                      value={reminder.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label">Amount</label>
                    <input
                      type="number"
                      className="form-control"
                      name="amount"
                      value={reminder.amount}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label">Due date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="dueDate"
                      value={reminder.dueDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label">Type</label>
                    <input
                      type="text"
                      className="form-control"
                      name="type"
                      placeholder="EMI / Loan / Bill / Credit Card"
                      value={reminder.type}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <button className="btn reminder-submit-btn" type="submit">
                      <i className="bi bi-plus-circle me-2"></i>
                      Add reminder
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-xl-8 col-lg-7">
          <div className="reminder-card">
            <div className="reminder-card-header">
              <i className="bi bi-list-check me-2"></i>
              Reminder list
            </div>
            <div className="reminder-card-body">
              <div className="table-responsive">
                <table className="reminder-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Amount</th>
                      <th>Due date</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reminders.length > 0 ? (
                      reminders.map((item, index) => (
                        <tr key={item.reminderId || item.id || index}>
                          <td>{item.title}</td>
                          <td>₹ {item.amount}</td>
                          <td>{item.dueDate}</td>
                          <td>{item.type}</td>
                          <td>
                            <span
                              className="reminder-status-badge"
                              style={{ backgroundColor: item.color || "#3b82f6" }}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td>
                            {item.status !== "PAID" && (
                              <button
                                className="btn btn-action btn-paid me-2"
                                onClick={() => handlePaid(item.reminderId || item.id)}
                              >
                                <i className="bi bi-check-circle"></i>
                              </button>
                            )}
                            <button
                              className="btn btn-action btn-delete"
                              onClick={() => handleDelete(item.reminderId || item.id)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="reminder-empty-state">
                          No reminders found yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </Layout>
  );
}

export default Reminder;