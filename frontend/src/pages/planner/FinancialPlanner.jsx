import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "../../CSS/calenderColor.css";

import Layout from "../../components/Layout/Layout";
import { getReminders } from "../../services/reminderService";

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value || 0);

function CalendarPanel({ reminders = [], selectedDate, setSelectedDate }) {
  const selectedDateStr = formatDate(selectedDate);
  const todayStr = formatDate(new Date());
  const todayFocusReminders = reminders.filter((item) => {
    if (item.status === "PAID") return false;
    return item.dueDate >= todayStr;
  });

  const tileClassName = ({ date, view }) => {
    if (view !== "month") return null;
    const calendarDate = formatDate(date);
    const dayReminders = reminders.filter((item) => item.dueDate === calendarDate);

    if (dayReminders.length > 0) {
      const hasUnpaid = dayReminders.some((item) => item.status !== "PAID");
      if (hasUnpaid) return "has-reminder-red";
      return "has-reminder-green";
    }
    return null;
  };

  const tileContent = ({ date, view }) => {
    if (view !== "month") return null;
    const calendarDate = formatDate(date);
    const dayReminders = reminders.filter((item) => item.dueDate === calendarDate);

    if (dayReminders.length > 0) {
      return (
        <div className="tile-tags-container">
          {dayReminders.map((item, idx) => {
            const isPaid = item.status === "PAID";
            const tagColorClass = isPaid ? "green" : "red";

            return (
              <div key={idx} className={`tile-tag ${tagColorClass}`}>
                <span className="dot">●</span>
                <span className="type-label">{item.type || "Bill"}</span>
                {item.amount && <span className="amount-label">₹{(Number(item.amount) / 1000).toFixed(1)}k</span>}
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="d-flex flex-column gap-3">
      <div className="fp-card card-accent-blue">
        <div className="fp-card-title">
          <i className="bi bi-calendar-week text-primary"></i>
          Payment calendar
        </div>
        <div className="fp-calendar-wrapper">
          <Calendar
            value={selectedDate}
            onChange={setSelectedDate}
            tileClassName={tileClassName}
            tileContent={tileContent}
            prev2Label={null}
            next2Label={null}
          />
        </div>
      </div>

      <div className="fp-card card-accent-amber">
        <div className="fp-card-title">
          <i className="bi bi-calendar-day text-warning"></i>
          Today’s focus
        </div>
        <div className="fp-mini-panel fp-mini-panel-wide">
          <i className="bi bi-wallet2 text-warning fs-4"></i>
          <div className="text-secondary small">
            {todayFocusReminders.length > 0
              ? `${todayFocusReminders.length} payment(s) ahead`
              : "No reminders for today."}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricsPanel({ reminders = [], selectedDate }) {
  const todayStr = formatDate(new Date());
  const selectedDateStr = formatDate(selectedDate);
  const selectedReminders = reminders.filter((item) => item.dueDate === selectedDateStr);

  const upcomingReminders = reminders.filter((item) => {
    if (item.status === "PAID") return false;
    return item.dueDate >= todayStr;
  });

  const overdueReminders = reminders.filter((item) => {
    if (item.status === "PAID") return false;
    return item.dueDate < todayStr;
  });

  const emiReminders = reminders.filter((item) => item.type?.toUpperCase().includes("EMI"));
  const billReminders = reminders.filter((item) => item.type?.toUpperCase().includes("BILL"));

  const totalUpcomingAmount = upcomingReminders.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  return (
    <div className="d-flex flex-column gap-3">
      <div className="fp-card card-accent-multi">
        <div className="fp-card-title">Financial pulse</div>
        <div className="row g-3 align-items-center">
          <div className="col-6">
            <div className="metric-badge badge-red">
              <div className="overview-stat-val text-danger">{overdueReminders.length}</div>
              <div className="overview-stat-lbl">Overdue</div>
            </div>
          </div>
          <div className="col-6">
            <div className="metric-badge badge-amber">
              <div className="overview-stat-val text-warning">{billReminders.length}</div>
              <div className="overview-stat-lbl">Bills</div>
            </div>
          </div>
          <div className="col-6">
            <div className="metric-badge badge-emerald">
              <div className="overview-stat-val text-success">{emiReminders.length}</div>
              <div className="overview-stat-lbl">EMIs</div>
            </div>
          </div>
          <div className="col-6">
            <div className="metric-badge badge-cyan">
              <div className="overview-stat-val text-cyan">₹ {formatCurrency(totalUpcomingAmount)}</div>
              <div className="overview-stat-lbl">Upcoming</div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-2">
        <div className="col-12">
          <div className="fp-card fp-card-large card-accent-purple h-100">
            <div className="fp-card-title">
              <i className="bi bi-calendar-event text-info"></i>
              Focus for {selectedDateStr}
            </div>
            <div className="row g-2">
              {selectedReminders.length === 0 ? (
                <div className="col-12 fp-empty-state">
                  Nothing is scheduled for this day yet.
                </div>
              ) : (
                selectedReminders.map((item, idx) => {
                  const isEMI = item.type?.toUpperCase().includes("EMI");
                  const isOverdue = item.dueDate < todayStr && item.status !== "PAID";

                  return (
                    <div className="col-md-6" key={item.id || idx}>
                      <div className={`focus-card ${isOverdue ? "focus-overdue" : ""}`}>
                        <div className="d-flex align-items-center gap-2 overflow-hidden">
                          <div className={`focus-icon-box ${isOverdue ? "red" : isEMI ? "blue" : "yellow"}`}>
                            <i className={`bi ${isEMI ? "bi-credit-card-fill" : "bi-receipt-cutoff"}`}></i>
                          </div>
                          <div className="overflow-hidden">
                            <div className="fw-bold text-white small text-truncate">
                              {item.title || (isEMI ? "EMI payment" : "Bill payment")}
                            </div>
                            <div className="text-secondary text-truncate" style={{ fontSize: "0.72rem" }}>
                              {item.amount ? `₹ ${item.amount}` : "Amount"}{" "}
                              <span className={isOverdue ? "text-danger ms-1" : "text-emerald ms-1"}>
                                {isOverdue ? "Overdue" : `Due ${item.dueDate.slice(5)}`}
                              </span>
                            </div>
                          </div>
                        </div>
                        <i className="bi bi-chevron-right text-secondary small flex-shrink-0 ms-1"></i>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="fp-card fp-card-large card-accent-blue h-100">
            <div className="fp-card-title">
              <i className="bi bi-clock-history text-primary"></i> Upcoming payments
            </div>
            <div className="table-responsive fp-table-wrap">
              <table className="fp-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Amount</th>
                    <th>Due</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingReminders.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center text-secondary py-2">
                        No upcoming payments
                      </td>
                    </tr>
                  ) : (
                    upcomingReminders.map((item, idx) => (
                      <tr key={item.id || idx}>
                        <td className="text-truncate" style={{ maxWidth: "70px" }}>{item.title || "N/A"}</td>
                        <td style={{ fontWeight: 600, color: "#38bdf8" }}>₹ {item.amount}</td>
                        <td style={{ color: "#94a3b8" }}>{item.dueDate}</td>
                        <td>
                          <span className="badge bg-indigo-subtle text-indigo" style={{ fontSize: "0.65rem" }}>
                            {item.type || "emi"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancialPlanner() {
  const [reminders, setReminders] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    loadReminders();
  }, []);

  const loadReminders = async () => {
    try {
      const data = await getReminders();
      setReminders(data || []);
    } catch (error) {
      console.log("Error loading reminders:", error);
    }
  };

  const upcomingCount = reminders.filter((item) => item.status !== "PAID" && item.dueDate >= formatDate(new Date())).length;
  const totalAmount = reminders.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const nextDue = 5;

  return (
    <Layout>
      <div className="fp-dashboard">
        <div className="fp-header-top">
          <div>
            <h2 className="fp-page-title">
              <i className="bi bi-check2-square me-2 text-primary"></i>
              Financial planner
            </h2>
            <p className="fp-subtitle">A calm, structured view of your income, reminders, goals, and due dates.</p>
          </div>

          <div className="fp-user-profile">
            <i className="bi bi-bell text-secondary me-2"></i>
            <i className="bi bi-gear text-secondary"></i>
          </div>
        </div>

        <div className="fp-hero-card">
          <div className="fp-hero-content">
            <div>
              <span className="fp-pill">Planning snapshot</span>
              <h3>Stay ahead of every bill and goal.</h3>
              <p>Track reminders, EMIs, and future payments in one beautifully organized dashboard.</p>
            </div>
            <div className="fp-hero-actions">
              <Link to="/reminders" className="fp-action-btn primary">+ Add reminder</Link>
              <Link to="/goals" className="fp-action-btn secondary">Review goals</Link>
            </div>
          </div>

          <div className="fp-stats-grid">
            <div className="fp-stat-card">
              <span className="fp-stat-label">Upcoming</span>
              <strong>{upcomingCount}</strong>
              <small>payments this month</small>
            </div>
            <div className="fp-stat-card">
              <span className="fp-stat-label">Next due</span>
              <strong>{nextDue}</strong>
              <small>keep your calendar visible</small>
            </div>
            <div className="fp-stat-card">
              <span className="fp-stat-label">Tracked value</span>
              <strong>₹ {formatCurrency(totalAmount)}</strong>
              <small>across reminders</small>
            </div>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-xl-7 col-lg-12">
            <CalendarPanel reminders={reminders} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
          </div>
          <div className="col-xl-5 col-lg-12">
            <MetricsPanel reminders={reminders} selectedDate={selectedDate} />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default FinancialPlanner;