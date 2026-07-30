import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import { getMonthlyReport } from "../../services/reportService";

import "../../CSS/Reports.css";

function Reports() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const data = await getMonthlyReport();
      setReport(data);
    } catch (error) {
      console.log(error);
      alert("Failed to load report");
    }
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(value || 0);

  const healthScore = Number(report?.financialHealthScore || 0);
  const healthStatus =
    healthScore >= 80 ? "Excellent" : healthScore >= 60 ? "Stable" : healthScore >= 40 ? "Needs attention" : "Critical";

  const savingsRate = report?.totalIncome
    ? Math.round(((report.totalIncome - report.totalExpense) / report.totalIncome) * 100)
    : 0;

  if (!report) {
    return (
      <Layout>
        <div className="reports-page loading-state">
          <div className="report-loading-card">
            <div className="spinner-border text-info"></div>
            <h4>Preparing your monthly financial report...</h4>
            <p>Your insights are being gathered from your latest financial activity.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="reports-page">
        <div className="reports-header">
          <div className="reports-heading-block">
            <span className="reports-eyebrow">Monthly Report</span>
            <h2>
              <i className="bi bi-bar-chart-line-fill me-2"></i>
              Financial Performance
            </h2>
            <p>
              A clear snapshot of your income, spending, balance, and financial health for {report.reportMonth}.
            </p>
          </div>
          <div className="reports-chip">{report.reportMonth}</div>
        </div>

      <div className="reports-grid">
        <div className="report-hero-card">
          <div className="hero-copy">
            <span className="hero-pill">Performance overview</span>
            <h3>Your finances are {healthStatus.toLowerCase()} this month.</h3>
            <p>
              This report highlights how your earnings, expenses, and savings pattern are shaping your financial stability.
            </p>
          </div>
          <div className="hero-metric">
            <div className="hero-score">{healthScore}</div>
            <div className="hero-score-label">Health score</div>
          </div>
        </div>

        <div className="report-summary-card income-card">
          <div className="summary-icon">
            <i className="bi bi-cash-stack"></i>
          </div>
          <div>
            <p>Total income</p>
            <h3>₹ {formatCurrency(report.totalIncome)}</h3>
            <small>Your earnings for the month</small>
          </div>
        </div>

        <div className="report-summary-card expense-card">
          <div className="summary-icon">
            <i className="bi bi-wallet2"></i>
          </div>
          <div>
            <p>Total expense</p>
            <h3>₹ {formatCurrency(report.totalExpense)}</h3>
            <small>Money spent across tracked items</small>
          </div>
        </div>

        <div className="report-summary-card balance-card">
          <div className="summary-icon">
            <i className="bi bi-piggy-bank"></i>
          </div>
          <div>
            <p>Net balance</p>
            <h3>₹ {formatCurrency(report.balance)}</h3>
            <small>Positive balance after obligations</small>
          </div>
        </div>

        <div className="report-insight-card wide-card">
          <div className="card-heading">
            <i className="bi bi-graph-up-arrow"></i>
            Financial health snapshot
          </div>
          <div className="insight-row">
            <div>
              <span className="metric-label">Health rating</span>
              <h4>{report.financialHealthRating}</h4>
            </div>
            <div>
              <span className="metric-label">Risk level</span>
              <h4>{report.riskLevel}</h4>
            </div>
            <div>
              <span className="metric-label">Savings rate</span>
              <h4>{savingsRate}%</h4>
            </div>
          </div>
          <p className="card-description">
            A strong savings rate and a stable health score indicate that your monthly habits are heading in the right direction.
          </p>
        </div>

        <div className="report-insight-card recommendation-card">
          <div className="card-heading">
            <i className="bi bi-lightbulb"></i>
            Recommendation
          </div>
          <p>{report.recommendation}</p>
          <div className="recommendation-footer">
            <span>Suggested action</span>
            <strong>Keep momentum and review recurring costs</strong>
          </div>
        </div>

        <div className="report-bottom-card">
          <div className="card-heading">
            <i className="bi bi-activity"></i>
            Monthly momentum
          </div>
          <div className="momentum-grid">
            <div className="momentum-item">
              <span>Cash flow rhythm</span>
              <strong>Steady and controlled</strong>
            </div>
            <div className="momentum-item">
              <span>Spending focus</span>
              <strong>Review recurring bills</strong>
            </div>
            <div className="momentum-item">
              <span>Goal alignment</span>
              <strong>On track for next milestone</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
    </Layout>
  );
}

export default Reports;