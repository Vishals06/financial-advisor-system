import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import { getReminders } from "../../services/reminderService";



import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "../../CSS/calenderColor.css";

function FinancialPlanner() {

    const [reminders, setReminders] = useState([]);

    const [selectedDate, setSelectedDate] = useState(new Date());

    useEffect(() => {
        loadReminders();
    }, []);

const loadReminders = async () => {

    console.log("loadReminders called");

    try {

        const data = await getReminders(); 

console.log(JSON.stringify(data, null, 2));

        setReminders(data);

    } catch (error) {

        console.log("ERROR:", error);

    }
};

    const today = new Date();

    const upcomingReminders = reminders.filter((item) => {
        if (item.status === "PAID") return false;
        return new Date(item.dueDate) >= today;
    });

    const overdueReminders = reminders.filter((item) => {
        if (item.status === "PAID") return false;
        return new Date(item.dueDate) < today;
    });

    const emiReminders = reminders.filter(
        (item) =>
            item.type &&
            item.type.toUpperCase().includes("EMI")
    );

    const billReminders = reminders.filter(
        (item) =>
            item.type &&
            (
                item.type.toUpperCase().includes("BILL") ||
                item.type.toUpperCase().includes("ELECTRICITY") ||
                item.type.toUpperCase().includes("WATER") ||
                item.type.toUpperCase().includes("PHONE") ||
                item.type.toUpperCase().includes("CREDIT")
            )
    );

    const paidReminders = reminders.filter(
        (item) => item.status === "PAID"
    );

    const todayReminders = reminders.filter((item) => {

    const todayString =
        today.getFullYear() +
        "-" +
        String(today.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(today.getDate()).padStart(2, "0");

    return item.dueDate === todayString;
});



const selectedDateReminders = reminders.filter((item) => {

    const selected =
        selectedDate.getFullYear() +
        "-" +
        String(selectedDate.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(selectedDate.getDate()).padStart(2, "0");

    return item.dueDate === selected;
});



    const totalUpcomingAmount = upcomingReminders.reduce(
        (sum, item) => sum + Number(item.amount),
        0
    );

const isSameDate = (date1, date2) => {

    const d1 = new Date(date1);
    const d2 = new Date(date2);

    return (
        d1.getFullYear() === d2.getFullYear() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getDate() === d2.getDate()
    );
};



const tileClassName = ({ date, view }) => {

    if (view !== "month") return null;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    const calendarDate = `${year}-${month}-${day}`;

    const reminder = reminders.find(
        item => item.dueDate === calendarDate
    );

    if (!reminder) return null;

    if (reminder.color === "BLUE") {
        return "paid-date";
    }

    return "pending-date";
};

    return (

        <Layout>

            <div className="container mt-4">

                <h2 className="mb-1">
                    <i className="bi bi-calendar-check me-2"></i>
                    Financial Planner
                </h2>

                <p className="text-muted mb-4">
                    Track EMIs, Bills and Upcoming Payments
                </p>

                <div className="row">
                                    <div className="col-lg-8">

<div className="card shadow mb-4">
    <div className="card-body">

        <h4 className="mb-3">
            <i className="bi bi-calendar3 me-2"></i>
            Payment Calendar
        </h4>

        <Calendar
    value={selectedDate}
    onChange={setSelectedDate}
    tileClassName={tileClassName}
/>

    </div>
</div>




<div className="card shadow mb-4">

    <div className="card-body">

        <h4 className="mb-3">
            <i className="bi bi-calendar-date me-2"></i>
            Reminders for Selected Date
        </h4>

        {selectedDateReminders.length === 0 ? (

            <p className="text-muted">
                No reminders on this date.
            </p>

        ) : (

            <table className="table table-bordered">

                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>

                    {selectedDateReminders.map((item) => (

                        <tr key={item.reminderId}>

                            <td>{item.title}</td>

                            <td>₹ {item.amount}</td>

                            <td>{item.type}</td>

                            <td>

                                <span
                                    className={`badge ${
                                        item.status === "PAID"
                                            ? "bg-success"
                                            : "bg-warning text-dark"
                                    }`}
                                >
                                    {item.status}
                                </span>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        )}

    </div>

</div>



                        <div className="card shadow mb-4">
                            <div className="card-body">

                                <h4 className="mb-3">
                                    <i className="bi bi-calendar-event me-2"></i>
                                    Today's Reminders
                                </h4>

                                {todayReminders.length === 0 ? (
                                    <p className="text-muted">
                                        No reminders for today.
                                    </p>
                                ) : (
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>Title</th>
                                                <th>Amount</th>
                                                <th>Due Date</th>
                                                <th>Type</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {todayReminders.map((item) => (
                                                <tr key={item.reminderId}>
                                                    <td>{item.title}</td>
                                                    <td>₹ {item.amount}</td>
                                                    <td>{item.dueDate}</td>
                                                    <td>{item.type}</td>
                                                    <td>
                                                        <span
                                                            className={`badge ${
                                                                item.status === "PAID"
                                                                    ? "bg-success"
                                                                    : "bg-warning"
                                                            }`}
                                                        >
                                                            {item.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}

                                        </tbody>
                                    </table>
                                )}

                            </div>
                        </div>

                        <div className="card shadow">
                            <div className="card-body">

                                <h4 className="mb-3">
                                    <i className="bi bi-clock-history me-2"></i>
                                    Upcoming Payments
                                </h4>

                                {upcomingReminders.length === 0 ? (
                                    <p className="text-muted">
                                        No upcoming payments.
                                    </p>
                                ) : (
                                    <table className="table table-hover">

                                        <thead>
                                            <tr>
                                                <th>Title</th>
                                                <th>Amount</th>
                                                <th>Due Date</th>
                                                <th>Type</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {upcomingReminders.map((item) => (
                                                <tr key={item.reminderId}>
                                                    <td>{item.title}</td>
                                                    <td>₹ {item.amount}</td>
                                                    <td>{item.dueDate}</td>
                                                    <td>{item.type}</td>
                                                </tr>
                                            ))}

                                        </tbody>

                                    </table>
                                )}

                            </div>
                        </div>

                    </div>

                    <div className="col-lg-4">

                        <div className="card shadow mb-3 text-center">
                            <div className="card-body">
                                <i className="bi bi-credit-card fs-1 text-danger"></i>
                                <h3 className="mt-3">{emiReminders.length}</h3>
                                <p>EMIs</p>
                            </div>
                        </div>

                        <div className="card shadow mb-3 text-center">
                            <div className="card-body">
                                <i className="bi bi-receipt fs-1 text-warning"></i>
                                <h3 className="mt-3">{billReminders.length}</h3>
                                <p>Bills</p>
                            </div>
                        </div>

                        <div className="card shadow mb-3 text-center">
                            <div className="card-body">
                                <i className="bi bi-exclamation-triangle-fill fs-1 text-danger"></i>
                                <h3 className="mt-3">{overdueReminders.length}</h3>
                                <p>Overdue Payments</p>
                            </div>
                        </div>

                        <div className="card shadow mb-3 text-center">
                            <div className="card-body">
                                <i className="bi bi-check-circle-fill fs-1 text-success"></i>
                                <h3 className="mt-3">{paidReminders.length}</h3>
                                <p>Completed</p>
                            </div>
                        </div>

                        <div className="card shadow text-center">
                            <div className="card-body">
                                <i className="bi bi-wallet2 fs-1 text-primary"></i>
                                <h3 className="mt-3">
                                    ₹ {totalUpcomingAmount.toFixed(2)}
                                </h3>
                                <p>Total Upcoming Amount</p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );
}

export default FinancialPlanner;