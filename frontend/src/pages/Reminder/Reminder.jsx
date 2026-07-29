import { useEffect, useState } from "react";

import {
    getReminders,
    addReminder,
    markAsPaid,
    deleteReminder
} from "../../services/reminderService";

import "../../CSS/Reminder.css";

function Reminder() {

    const [reminders, setReminders] = useState([]);

    const [reminder, setReminder] = useState({
        title: "",
        amount: "",
        dueDate: "",
        type: ""
    });

    useEffect(() => {
        loadReminders();
    }, []);

    const loadReminders = async () => {
        try {
            const data = await getReminders();
            setReminders(data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        setReminder({
            ...reminder,
            [e.target.name]: e.target.value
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
                type: ""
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

        <div className="container-fluid reminder-page py-4">

            <div className="reminder-header mb-4">

                <h2>
                    <i className="bi bi-bell-fill me-2"></i>
                    Reminder Management
                </h2>

                <p className="text-muted mb-0">
                    Manage Bills, EMI, Credit Cards & Loan Reminders
                </p>

            </div>

            <div className="card reminder-card shadow-sm">

                <div className="card-header bg-primary text-white">

                    <h5 className="mb-0">
                        <i className="bi bi-plus-circle me-2"></i>
                        Add New Reminder
                    </h5>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Title
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="title"
                                    value={reminder.title}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Amount
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="amount"
                                    value={reminder.amount}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="dueDate"
                                    value={reminder.dueDate}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Type
                                </label>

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

                                <button
                                    className="btn btn-primary px-4"
                                    type="submit"
                                >
                                    <i className="bi bi-plus-circle me-2"></i>
                                    Add Reminder
                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>

            <div className="card reminder-card shadow-sm mt-4">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">
                        <i className="bi bi-table me-2"></i>
                        Reminder List
                    </h5>

                </div>

                <div className="card-body">

                    <div className="table-responsive">
                                                <table className="table table-hover align-middle">

                            <thead className="table-primary">

                                <tr>
                                    <th>Title</th>
                                    <th>Amount</th>
                                    <th>Due Date</th>
                                    <th>Type</th>
                                    <th>Status</th>
                                    <th width="200">Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                {reminders.length > 0 ? (

                                    reminders.map((item) => (

                                        <tr key={item.reminderId}>

                                            <td className="fw-semibold">
                                                {item.title}
                                            </td>

                                            <td className="text-primary fw-bold">
                                                ₹ {item.amount}
                                            </td>

                                            <td>{item.dueDate}</td>

                                            <td>{item.type}</td>

                                            <td>

                                                <span
                                                    className="badge"
                                                    style={{
                                                        backgroundColor: item.color
                                                    }}
                                                >
                                                    {item.status}
                                                </span>

                                            </td>

                                            <td>

                                                {item.status !== "PAID" && (

                                                    <button
                                                        className="btn btn-success btn-sm me-2"
                                                        onClick={() =>
                                                            handlePaid(item.reminderId)
                                                        }
                                                    >
                                                        <i className="bi bi-check-circle"></i>
                                                    </button>

                                                )}

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        handleDelete(item.reminderId)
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
                                            colSpan="6"
                                            className="text-center text-muted py-4"
                                        >
                                            No Reminders Found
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

export default Reminder;