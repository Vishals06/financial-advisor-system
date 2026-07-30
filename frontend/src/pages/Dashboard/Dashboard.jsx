import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout/Layout";
import { getDashboard } from "../../services/dashboardService";
import { getTransactions } from "../../services/expenseService"; // Service to pull all transactions

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    Legend
} from "recharts";

import "../../CSS/Dashboard.css";

// Rich Custom Tooltip with Financial Summary Indicators
const RealWorldTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        const income = payload.find(p => p.dataKey === "income" || p.dataKey === "Income")?.value || 0;
        const expense = payload.find(p => p.dataKey === "expense" || p.dataKey === "Expense")?.value || 0;
        const net = income - expense;
        const savingsRate = income > 0 ? ((net / income) * 100).toFixed(1) : 0;

        return (
            <div className="p-3 shadow-lg rounded-3 border" style={{ background: "#0f172a", borderColor: "#334155", color: "#f8fafc", minWidth: "210px" }}>
                <div className="d-flex justify-content-between align-items-center mb-2 border-bottom border-secondary pb-1">
                    <span className="fw-bold text-white fs-6">{label}</span>
                    <span className="badge bg-secondary text-uppercase" style={{ fontSize: "0.65rem" }}>Monthly Cashflow</span>
                </div>
                
                <div className="d-flex flex-column gap-1.5 mb-2" style={{ fontSize: "0.85rem" }}>
                    <div className="d-flex justify-content-between align-items-center">
                        <span style={{ color: "#10b981" }}>● Income:</span>
                        <span className="fw-semibold">₹ {income.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                        <span style={{ color: "#ef4444" }}>● Expense:</span>
                        <span className="fw-semibold">₹ {expense.toLocaleString('en-IN')}</span>
                    </div>
                </div>

                <div className="pt-2 border-top border-secondary border-opacity-50" style={{ fontSize: "0.8rem" }}>
                    <div className="d-flex justify-content-between align-items-center">
                        <span className="text-slate-400">Net Savings:</span>
                        <span className={`fw-bold ${net >= 0 ? "text-success" : "text-danger"}`}>
                            {net >= 0 ? `+ ₹ ${net.toLocaleString('en-IN')}` : `- ₹ ${Math.abs(net).toLocaleString('en-IN')}`}
                        </span>
                    </div>
                    {income > 0 && (
                        <div className="d-flex justify-content-between align-items-center mt-1">
                            <span className="text-slate-400">Savings Rate:</span>
                            <span className="fw-semibold text-info">{savingsRate}%</span>
                        </div>
                    )}
                </div>
            </div>
        );
    }
    return null;
};

function Dashboard() {
    const fullName = localStorage.getItem("fullName") || "WarrenBuffet";

    const [dashboard, setDashboard] = useState({
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        healthScore: 0,
        goalCount: 0,
        reminderCount: 0,
        notificationCount: 0,
        monthlyData: []
    });

    const [rawTransactions, setRawTransactions] = useState([]);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            const dashData = await getDashboard();
            setDashboard(dashData);

            // Fetch actual transaction entries for timeline building
            const txList = await getTransactions();
            if (Array.isArray(txList)) {
                setRawTransactions(txList);
            }
        } catch (error) {
            console.error("Error loading dashboard data:", error);
        }
    };

    // PROCESS MONTHLY TREND DATA (Aggregates strictly by Month, e.g., "Jan 2026")
    const timelineChartData = useMemo(() => {
        if (rawTransactions.length > 0) {
            const map = {};

            rawTransactions.forEach((tx) => {
                const rawDate = tx.transactionDate || tx.date || "Unknown";
                let monthLabel = rawDate;
                let sortKey = 0;

                if (rawDate !== "Unknown") {
                    const d = new Date(rawDate);
                    if (!isNaN(d.getTime())) {
                        // Formats horizontal axis label as Month & Year (e.g., "Jan 2026")
                        monthLabel = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
                        // Grouping key based on YYYY-MM to ensure accurate sorting order
                        sortKey = d.getFullYear() * 100 + (d.getMonth() + 1);
                    }
                }

                if (!map[monthLabel]) {
                    map[monthLabel] = { label: monthLabel, income: 0, expense: 0, sortKey };
                }

                const amt = Number(tx.amount) || 0;
                const type = (tx.transactionType || tx.type || "").toUpperCase();

                if (type === "INCOME") {
                    map[monthLabel].income += amt;
                } else if (type === "EXPENSE") {
                    map[monthLabel].expense += amt;
                }
            });

            const sorted = Object.values(map).sort((a, b) => a.sortKey - b.sortKey);

            if (sorted.length > 0) {
                let runningBalance = 0;
                return sorted.map((pt) => {
                    runningBalance += (pt.income - pt.expense);
                    return {
                        ...pt,
                        Income: pt.income,
                        Expense: pt.expense,
                        Balance: runningBalance
                    };
                });
            }
        }

        return [];
    }, [rawTransactions]);

    const incomeVal = Number(dashboard.totalIncome) || 0;
    const expenseVal = Number(dashboard.totalExpense) || 0;
    const balanceVal = Number(dashboard.balance) || 0;
    const isDeficit = expenseVal > incomeVal;

    return (
        <Layout>
            <div className="container-fluid px-0">

                {/* Dashboard Header */}
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                        <h2 className="text-white fw-bold mb-1">Financial Overview</h2>
                        <p className="small mb-0" style={{ color: "#cbd5e1" }}>
                            Welcome back, <span className="text-white fw-semibold">{fullName}</span>. Here is your modern financial summary.
                        </p>
                    </div>
                </div>

                {/* 1. Top Metric Cards */}
                <div className="row g-3 mb-4">
                    <div className="col-md-3">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-between">
                                <div>
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <h6>Total Income</h6>
                                        <i className="bi bi-wallet2 text-success fs-5"></i>
                                    </div>
                                    <h3 className="text-success mb-0">
                                        ₹ {incomeVal.toLocaleString('en-IN')}
                                    </h3>
                                </div>
                                <Link to="/income" className="btn btn-success mt-3 w-100">
                                    Manage Income
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-between">
                                <div>
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <h6>Total Expense</h6>
                                        <i className="bi bi-credit-card text-danger fs-5"></i>
                                    </div>
                                    <h3 className="text-danger mb-0">
                                        ₹ {expenseVal.toLocaleString('en-IN')}
                                    </h3>
                                </div>
                                <Link to="/expense" className="btn btn-danger mt-3 w-100">
                                    Manage Expense
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-center">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    <h6>Net Balance</h6>
                                    <i className="bi bi-cash-stack text-primary fs-5"></i>
                                </div>
                                <h3 className="text-primary mb-0">
                                    ₹ {balanceVal.toLocaleString('en-IN')}
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-center">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    <h6>Health Score</h6>
                                    <i className="bi bi-heart-pulse-fill text-warning fs-5"></i>
                                </div>
                                <h2 className={
                                    dashboard.healthScore >= 80 ? "text-success mb-0" :
                                    dashboard.healthScore >= 50 ? "text-warning mb-0" : "text-danger mb-0"
                                }>
                                    {dashboard.healthScore}%
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Interactive Up & Down Waves Chart & Enhanced Balance Chart */}
                <div className="row g-3 mb-4">
                    {/* Up & Down Streak Area Chart */}
                    <div className="col-lg-6">
                        <div className="card dashboard-card h-100">
                            <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <h5 className="text-white mb-0">Income & Expense Waves</h5>
                                        <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>
                                            Monthly cash flow trajectory
                                        </span>
                                    </div>
                                    
                                    <span 
                                        className="px-2.5 py-1 rounded-2 fw-semibold"
                                        style={{
                                            fontSize: "0.75rem",
                                            backgroundColor: isDeficit ? "rgba(239, 68, 68, 0.2)" : "rgba(16, 185, 129, 0.2)",
                                            color: isDeficit ? "#fca5a5" : "#6ee7b7",
                                            border: `1px solid ${isDeficit ? "rgba(239, 68, 68, 0.5)" : "rgba(16, 185, 129, 0.5)"}`
                                        }}
                                    >
                                        {isDeficit ? "⚠️ High Expense Alert" : "✓ Healthy Flow"}
                                    </span>
                                </div>

                                {timelineChartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height={270}>
                                        <AreaChart data={timelineChartData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
                                            <defs>
                                                <linearGradient id="incomeGlow" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.5}/>
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02}/>
                                                </linearGradient>
                                                <linearGradient id="expenseGlow" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.5}/>
                                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis dataKey="label" stroke="#94a3b8" tick={{ fontSize: 11 }} axisLine={false} />
                                            <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} axisLine={false} />
                                            <Tooltip content={<RealWorldTooltip />} />
                                            <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: "0.8rem" }} />

                                            <Area
                                                type="monotone"
                                                name="Income Stream"
                                                dataKey="income"
                                                stroke="#10b981"
                                                strokeWidth={3}
                                                fillOpacity={1}
                                                fill="url(#incomeGlow)"
                                                dot={{ r: 5, fill: "#10b981", strokeWidth: 2, stroke: "#0f172a" }}
                                                activeDot={{ r: 7, fill: "#10b981", stroke: "#ffffff" }}
                                            />

                                            <Area
                                                type="monotone"
                                                name="Expense Outflow"
                                                dataKey="expense"
                                                stroke="#ef4444"
                                                strokeWidth={3}
                                                fillOpacity={1}
                                                fill="url(#expenseGlow)"
                                                dot={{ r: 5, fill: "#ef4444", strokeWidth: 2, stroke: "#0f172a" }}
                                                activeDot={{ r: 7, fill: "#ef4444", stroke: "#ffffff" }}
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="d-flex flex-column align-items-center justify-content-center h-75 py-5 text-center">
                                        <i className="bi bi-graph-up text-secondary fs-1 mb-2"></i>
                                        <p className="text-slate-300 small mb-0" style={{ color: "#cbd5e1" }}>
                                            No transaction entries found. Add income/expenses to see chart streaks!
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Balance & Reserves Comparison Chart */}
                    <div className="col-lg-6">
                        <div className="card dashboard-card h-100">
                            <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <h5 className="text-white mb-0">Balance & Reserve Analytics</h5>
                                        <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>
                                            Proportional monthly cash growth vs spending
                                        </span>
                                    </div>

                                    <span 
                                        className="px-2.5 py-1 rounded-2 fw-semibold"
                                        style={{
                                            fontSize: "0.75rem",
                                            backgroundColor: "rgba(59, 130, 246, 0.2)",
                                            color: "#93c5fd",
                                            border: "1px solid rgba(59, 130, 246, 0.5)"
                                        }}
                                    >
                                        📊 Multi-Metric Comparison
                                    </span>
                                </div>

                                {timelineChartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height={270}>
                                        <BarChart data={timelineChartData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }} barGap={6}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis dataKey="label" stroke="#94a3b8" tick={{ fontSize: 11 }} axisLine={false} />
                                            <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} axisLine={false} />
                                            <Tooltip content={<RealWorldTooltip />} />
                                            <Legend verticalAlign="top" height={36} iconType="rect" wrapperStyle={{ fontSize: "0.8rem" }} />
                                            <ReferenceLine y={0} stroke="#475569" strokeDasharray="3 3" />
                                            
                                            <Bar name="Income" dataKey="Income" fill="#10b981" radius={[6, 6, 0, 0]} />
                                            <Bar name="Expense" dataKey="Expense" fill="#ef4444" radius={[6, 6, 0, 0]} />
                                            <Bar name="Net Balance" dataKey="Balance" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="d-flex flex-column align-items-center justify-content-center h-75 py-5 text-center">
                                        <i className="bi bi-bar-chart-line text-secondary fs-1 mb-2"></i>
                                        <p className="text-slate-300 small mb-0" style={{ color: "#cbd5e1" }}>
                                            No overview data yet. Add income or expense entries!
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Action Counters Row */}
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-between">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    <h5 className="text-white">Financial Goals</h5>
                                    <i className="bi bi-bullseye text-primary"></i>
                                </div>
                                <h1 className="text-primary fw-bold my-2">{dashboard.goalCount}</h1>
                                <Link to="/goals" className="btn btn-glow-primary w-100">
                                    Manage Goals
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-between">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    <h5 className="text-white">Reminders</h5>
                                    <i className="bi bi-bell-fill text-warning"></i>
                                </div>
                                <h1 className="text-warning fw-bold my-2">{dashboard.reminderCount}</h1>
                                <Link to="/reminders" className="btn btn-glow-warning w-100">
                                    Manage Reminders
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-between">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    <h5 className="text-white">Notifications</h5>
                                    <i className="bi bi-envelope-fill text-danger"></i>
                                </div>
                                <h1 className="text-danger fw-bold my-2">{dashboard.notificationCount}</h1>
                                <Link to="/notifications" className="btn btn-glow-danger w-100">
                                    View Notifications
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. Advisory & Reports Row */}
                <div className="row g-3">
                    <div className="col-md-6">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-between">
                                <div>
                                    <h5 className="text-white mb-2">Investment Advisory</h5>
                                    <p className="card-description mb-3">
                                        Personalized suggestions tailored to your health score and cash flow.
                                    </p>
                                </div>
                                <Link to="/investment" className="btn btn-glow-warning w-100">
                                    View Recommendations
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="card dashboard-card h-100">
                            <div className="card-body d-flex flex-column justify-content-between">
                                <div>
                                    <h5 className="text-white mb-2">Monthly Reports</h5>
                                    <p className="card-description mb-3">
                                        Download detailed financial breakdowns and historic audit trail.
                                    </p>
                                </div>
                                <Link to="/reports" className="btn btn-glow-dark w-100">
                                    View Detailed Reports
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </Layout>
    );
}

export default Dashboard;