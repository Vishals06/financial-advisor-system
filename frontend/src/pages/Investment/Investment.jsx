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
        <div className="investment-page loading-state">
          <div className="loading-card">
            <div className="spinner-border text-primary"></div>
            <h4>Loading investment recommendation...</h4>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="investment-page">
        <div className="investment-header">
          <div>
            <h2>
              <i className="bi bi-graph-up-arrow me-2"></i>
              Investment recommendation
            </h2>
            <p>Personalized insights based on your financial health and goals.</p>
          </div>
          <div className="investment-header-badges">
            <span className="investment-pill">Smart insights</span>
            <span className="investment-pill subtle">Portfolio ready</span>
          </div>
        </div>

        <div className="investment-hero-card">
          <div className="investment-hero-content">
            <div>
              <span className="investment-pill">Planning snapshot</span>
              <h3>Your next move should feel confident and calm.</h3>
              <p>Explore a balanced allocation strategy tailored to your current risk profile.</p>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="investment-card summary-card">
              <div className="investment-card-title">
                <i className="bi bi-heart-pulse-fill text-success me-2"></i>
                Financial health score
              </div>
              <div className="investment-value success">{investment.financialHealthScore}</div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="investment-card summary-card">
              <div className="investment-card-title">
                <i className="bi bi-shield-check text-primary me-2"></i>
                Risk level
              </div>
              <div className="investment-value primary">{investment.riskLevel}</div>
            </div>
          </div>

          <div className="col-12">
            <div className="investment-card recommendation-card">
              <div className="investment-card-title">
                <i className="bi bi-lightbulb-fill text-warning me-2"></i>
                Recommendation
              </div>
              <p>{investment.recommendation}</p>
            </div>
          </div>

          <div className="col-12">
            <div className="investment-card portfolio-card">
              <div className="investment-card-title">
                <i className="bi bi-pie-chart-fill me-2"></i>
                Recommended portfolio
              </div>
              <ul className="investment-list">
                <li>{investment.assetAllocation1}</li>
                <li>{investment.assetAllocation2}</li>
                <li>{investment.assetAllocation3}</li>
              </ul>
            </div>
          </div>

          <div className="col-12">
            <div className="investment-card disclaimer-card">
              <div className="investment-card-title">
                <i className="bi bi-info-circle me-2"></i>
                Disclaimer
              </div>
              <p>{investment.disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Investment;