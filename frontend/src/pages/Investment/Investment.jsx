import { useEffect, useState } from "react";
import { getInvestmentRecommendation } from "../../services/investmentService";

import Layout from "../../components/Layout/Layout";
import "../../CSS/Investment.css";

function Investment() {

    const [investment, setInvestment] = useState(null);

    useEffect(() => {
        fetchRecommendation();
    }, []);

    const fetchRecommendation = async () => {

        try {

            const data = await getInvestmentRecommendation();
            setInvestment(data);

        } catch (error) {

            console.log(error);
            alert("Failed to load recommendation");

        }

    };

    if (!investment) {

        return (
            <Layout>
                <div className="container text-center mt-5">
                    <div className="spinner-border text-primary"></div>
                    <h4 className="mt-3">Loading Investment Recommendation...</h4>
                </div>
            </Layout>
        );

    }

    return (

        <Layout>

            <div className="container-fluid investment-page py-4">

                <div className="investment-header mb-4">

                    <h2>
                        <i className="bi bi-graph-up-arrow me-2"></i>
                        Investment Recommendation
                    </h2>

                    <p className="text-muted mb-0">
                        Personalized Investment Suggestions Based on Your Financial Health
                    </p>

                </div>

                <div className="card investment-card shadow">

                    <div className="card-body">

                        <div className="row g-4">

                            <div className="col-md-6">

                                <div className="summary-box">

                                    <h5>
                                        <i className="bi bi-heart-pulse-fill text-success me-2"></i>
                                        Financial Health Score
                                    </h5>

                                    <h2 className="text-success">
                                        {investment.financialHealthScore}
                                    </h2>

                                </div>

                            </div>

                            <div className="col-md-6">

                                <div className="summary-box">

                                    <h5>
                                        <i className="bi bi-shield-check text-primary me-2"></i>
                                        Risk Level
                                    </h5>

                                    <h2 className="text-primary">
                                        {investment.riskLevel}
                                    </h2>

                                </div>

                            </div>

                            <div className="col-12">

                                <div className="recommendation-box">

                                    <h4>
                                        <i className="bi bi-lightbulb-fill text-warning me-2"></i>
                                        Recommendation
                                    </h4>

                                    <p>
                                        {investment.recommendation}
                                    </p>

                                </div>

                            </div>

                            <div className="col-12">

                                <div className="portfolio-box">

                                    <h4>
                                        <i className="bi bi-pie-chart-fill me-2"></i>
                                        Recommended Portfolio
                                    </h4>

                                    <ul className="list-group">

                                        <li className="list-group-item">
                                            {investment.assetAllocation1}
                                        </li>

                                        <li className="list-group-item">
                                            {investment.assetAllocation2}
                                        </li>

                                        <li className="list-group-item">
                                            {investment.assetAllocation3}
                                        </li>

                                    </ul>

                                </div>

                            </div>

                            <div className="col-12">

                                <div className="alert alert-warning mt-3">

                                    <strong>Disclaimer:</strong><br />

                                    {investment.disclaimer}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>

    );

}

export default Investment;