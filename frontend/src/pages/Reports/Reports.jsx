import { useEffect, useState } from "react";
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

    if (!report) {

        return (

            <div className="container text-center mt-5">

                <div className="spinner-border text-primary"></div>

                <h4 className="mt-3">
                    Loading Monthly Report...
                </h4>

            </div>

        );

    }

    return (

        <div className="container-fluid reports-page py-4">

            <div className="reports-header mb-4">

                <h2>
                    <i className="bi bi-bar-chart-line-fill me-2"></i>
                    Monthly Financial Report
                </h2>

                <p className="text-muted">
                    Financial Summary & Performance Analysis
                </p>

            </div>

            <div className="card reports-card shadow">

                <div className="card-header bg-primary text-white">

                    <h4 className="mb-0">
                        {report.reportMonth}
                    </h4>

                </div>

                <div className="card-body">

                    <div className="row g-4">

                        <div className="col-md-4">

                            <div className="report-box income-box">

                                <h6>Total Income</h6>

                                <h3>
                                    ₹ {report.totalIncome}
                                </h3>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="report-box expense-box">

                                <h6>Total Expense</h6>

                                <h3>
                                    ₹ {report.totalExpense}
                                </h3>

                            </div>

                        </div>

                        <div className="col-md-4">

                            <div className="report-box balance-box">

                                <h6>Balance</h6>

                                <h3>
                                    ₹ {report.balance}
                                </h3>

                            </div>

                        </div>

                        <div className="col-md-6">

                            <div className="report-info">

                                <h5>
                                    <i className="bi bi-heart-pulse-fill text-success me-2"></i>
                                    Financial Health Score
                                </h5>

                                <h2 className="text-success">
                                    {report.financialHealthScore}
                                </h2>

                            </div>

                        </div>

                        <div className="col-md-6">

                            <div className="report-info">

                                <h5>
                                    <i className="bi bi-award-fill text-warning me-2"></i>
                                    Rating
                                </h5>

                                <h2 className="text-warning">
                                    {report.financialHealthRating}
                                </h2>

                            </div>

                        </div>

                        <div className="col-12">

                            <div className="report-info">

                                <h5>
                                    <i className="bi bi-shield-check text-primary me-2"></i>
                                    Risk Level
                                </h5>

                                <h4>
                                    {report.riskLevel}
                                </h4>

                            </div>

                        </div>

                        <div className="col-12">

                            <div className="alert alert-info">

                                <h5>
                                    Recommendation
                                </h5>

                                <p className="mb-0">
                                    {report.recommendation}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Reports;