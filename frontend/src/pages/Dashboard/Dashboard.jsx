import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout/Layout";
import { getDashboard } from "../../services/dashboardService";


import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

import "../../CSS/Dashboard.css";

function Dashboard() {

    const fullName = localStorage.getItem("fullName");

    const [dashboard, setDashboard] = useState({
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        healthScore: 0,
        goalCount: 0,
        reminderCount: 0,
        notificationCount: 0,
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const data = await getDashboard();
            setDashboard(data);
        } catch (error) {
            console.error(error);
        }
    };

    const pieData = [
        {
            name: "Income",
            value: Number(dashboard.totalIncome)
        },
        {
            name: "Expense",
            value: Number(dashboard.totalExpense)
        }
    ];

    const barData = [
        {
            name: "Income",
            amount: Number(dashboard.totalIncome)
        },
        {
            name: "Expense",
            amount: Number(dashboard.totalExpense)
        },
        {
            name: "Balance",
            amount: Number(dashboard.balance)
        }
    ];

    const COLORS = ["#198754", "#dc3545"];

    return (
        <Layout>

            <div className="container mt-4">

                <h2>Smart Financial Advisor</h2>
                <h5 className="mb-4">
                    Welcome, {fullName}
                </h5>

                <div className="row">
                    {/* Total Income */}

<div className="col-md-3 mb-3">
    <div className="card dashboard-card text-center h-100">
        <div className="card-body">

            <h6>
                <i className="bi bi-wallet2 text-success me-2"></i>
                Total Income
            </h6>

            <h3 className="text-success">
                ₹ {dashboard.totalIncome}
            </h3>

            <Link
                to="/income"
                className="btn btn-success mt-2"
            >
                Manage
            </Link>

        </div>
    </div>
</div>

{/* Total Expense */}

<div className="col-md-3 mb-3">
    <div className="card dashboard-card text-center h-100">
        <div className="card-body">

            <h6>
                <i className="bi bi-credit-card text-danger me-2"></i>
                Total Expense
            </h6>

            <h3 className="text-danger">
                ₹ {dashboard.totalExpense}
            </h3>

            <Link
                to="/expense"
                className="btn btn-danger mt-2"
            >
                Manage
            </Link>

        </div>
    </div>
</div>

{/* Balance */}

<div className="col-md-3 mb-3">
    <div className="card dashboard-card text-center h-100">
        <div className="card-body">

            <h6>
                <i className="bi bi-cash-stack text-primary me-2"></i>
                Balance
            </h6>

            <h3 className="text-primary">
                ₹ {dashboard.balance}
            </h3>

        </div>
    </div>
</div>

{/* Health Score */}

<div className="col-md-3 mb-3">
    <div className="card dashboard-card text-center h-100">
        <div className="card-body">

            <h6>
                <i className="bi bi-heart-pulse-fill text-warning me-2"></i>
                Health Score
            </h6>

            <h2
                className={
                    dashboard.healthScore >= 80
                        ? "text-success"
                        : dashboard.healthScore >= 50
                        ? "text-warning"
                        : "text-danger"
                }
            >
                {dashboard.healthScore}%
            </h2>

        </div>
    </div>
</div>


{/* Goals */}

<div className="col-md-4 mb-3">
    <div className="card dashboard-card text-center h-100">
        <div className="card-body">

            <h5>
                <i className="bi bi-bullseye me-2"></i>
                Financial Goals
            </h5>

            <h1 className="text-primary">
                {dashboard.goalCount}
            </h1>

            <Link
                to="/goals"
                className="btn btn-primary"
            >
                Manage
            </Link>

        </div>
    </div>
</div>

{/* Reminders */}

<div className="col-md-4 mb-3">
    <div className="card dashboard-card text-center h-100">
        <div className="card-body">

            <h5>
                <i className="bi bi-bell-fill me-2"></i>
                Reminders
            </h5>

            <h1 className="text-warning">
                {dashboard.reminderCount}
            </h1>

            <Link
                to="/reminders"
                className="btn btn-warning"
            >
                Manage
            </Link>

        </div>
    </div>
</div>

{/* Notifications */}

<div className="col-md-4 mb-3">
    <div className="card dashboard-card text-center h-100">
        <div className="card-body">

            <h5>
                <i className="bi bi-envelope-fill me-2"></i>
                Notifications
            </h5>

            <h1 className="text-danger">
                {dashboard.notificationCount}
            </h1>

            <Link
                to="/notifications"
                className="btn btn-danger"
            >
                View
            </Link>

        </div>
    </div>
</div>

{/* Investment */}

<div className="col-md-6 mb-3">
    <div className="card dashboard-card h-100">
        <div className="card-body text-center">

            <h5>
                <i className="bi bi-graph-up-arrow me-2"></i>
                Investment Recommendation
            </h5>

            <p>
                View personalized investment suggestions.
            </p>

            <Link
                to="/investment"
                className="btn btn-warning"
            >
                Open
            </Link>

        </div>
    </div>
</div>

{/* Reports */}

<div className="col-md-6 mb-3">
    <div className="card dashboard-card h-100">
        <div className="card-body text-center">

            <h5>
                <i className="bi bi-bar-chart-fill me-2"></i>
                Monthly Reports
            </h5>

            <p>
                View your financial reports and analytics.
            </p>

            <Link
                to="/reports"
                className="btn btn-dark"
            >
                View Report
            </Link>

        </div>
    </div>
</div>




{/* Pie Chart */}

<div className="col-lg-6 mb-4">
    <div className="card dashboard-card h-100">
        <div className="card-body">

            <h5 className="mb-3">
                <i className="bi bi-pie-chart-fill me-2"></i>
                Income vs Expense
            </h5>

            <ResponsiveContainer width="100%" height={300}>
                <PieChart>

                    <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={100}
                        label
                    >

                        {pieData.map((entry, index) => (

                            <Cell
                                key={index}
                                fill={COLORS[index % COLORS.length]}
                            />

                        ))}

                    </Pie>

                    <Tooltip />
                    <Legend />

                </PieChart>
            </ResponsiveContainer>

        </div>
    </div>
</div>

{/* Bar Chart */}

<div className="col-lg-6 mb-4">
    <div className="card dashboard-card h-100">
        <div className="card-body">

            <h5 className="mb-3">
                <i className="bi bi-bar-chart-fill me-2"></i>
                Financial Overview
            </h5>

            <ResponsiveContainer width="100%" height={300}>

                <BarChart data={barData}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Legend />

                    <Bar
                        dataKey="amount"
                        fill="#0d6efd"
                        radius={[8, 8, 0, 0]}
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>
    </div>
</div>

</div>
</div>
</Layout>
    );
}
export default Dashboard;