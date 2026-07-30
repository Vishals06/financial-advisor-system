import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import {
  getGoals,
  addGoal,
  updateGoal,
  deleteGoal,
} from "../../services/goalService";

import "../../CSS/Goals.css";

function Goals() {
  const [goals, setGoals] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [goal, setGoal] = useState({
    goalName: "",
    targetAmount: "",
    currentAmount: "",
    targetDate: "",
  });

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const data = await getGoals();
      setGoals(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setGoal({
      ...goal,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateGoal(editingId, goal);
        alert("Goal Updated Successfully");
      } else {
        await addGoal(goal);
        alert("Goal Added Successfully");
      }

      setGoal({
        goalName: "",
        targetAmount: "",
        currentAmount: "",
        targetDate: "",
        status: "In Progress",
      });

      setEditingId(null);
      fetchGoals();
    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  const handleEdit = (g) => {
    setEditingId(g.goalId);
    setGoal({
      goalName: g.goalName,
      targetAmount: g.targetAmount,
      currentAmount: g.currentAmount,
      targetDate: g.targetDate,
      status: g.status,
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete Goal?")) {
      await deleteGoal(id);
      fetchGoals();
    }
  };

  const totalTarget = goals.reduce((sum, item) => sum + Number(item.targetAmount || 0), 0);
  const totalSaved = goals.reduce((sum, item) => sum + Number(item.currentAmount || 0), 0);
  const completedGoals = goals.filter((item) => item.status === "Completed").length;
  const progressPercent = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

  return (
    <Layout>
      <div className="goals-page">
      <div className="goals-header">
        <div className="goals-heading-block">
          <span className="goal-eyebrow">Goals</span>
          <h2>
            <i className="bi bi-bullseye me-2"></i>
            Financial goals
          </h2>
          <p>Create, track, and celebrate the milestones that shape your future.</p>
        </div>
        <div className="goals-header-badges">
          <span className="goal-pill">Goal tracker</span>
          <span className="goal-pill subtle">{completedGoals} completed</span>
        </div>
      </div>

      <div className="goals-hero-card">
        <div className="goals-hero-content">
          <div>
            <span className="goal-pill">Momentum</span>
            <h3>Stay aligned with every milestone you care about.</h3>
            <p>Organize your future plans in a calmer, clearer space with quick progress insight.</p>
          </div>
          <div className="goals-hero-stats">
            <div className="goal-metric">
              <span className="goal-metric-label">Saved</span>
              <strong>₹ {totalSaved}</strong>
            </div>
            <div className="goal-metric">
              <span className="goal-metric-label">Target</span>
              <strong>₹ {totalTarget}</strong>
            </div>
            <div className="goal-metric">
              <span className="goal-metric-label">Progress</span>
              <strong>{progressPercent}%</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-xl-4 col-lg-5">
          <div className="goals-card">
            <div className="goals-card-header">
              <i className="bi bi-plus-circle me-2"></i>
              {editingId ? "Update goal" : "Add new goal"}
            </div>
            <div className="goals-card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-12 mb-3">
                    <label className="form-label">Goal name</label>
                    <input
                      type="text"
                      name="goalName"
                      className="form-control"
                      value={goal.goalName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label">Target amount</label>
                    <input
                      type="number"
                      name="targetAmount"
                      className="form-control"
                      value={goal.targetAmount}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label">Current amount</label>
                    <input
                      type="number"
                      name="currentAmount"
                      className="form-control"
                      value={goal.currentAmount}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label">Target date</label>
                    <input
                      type="date"
                      name="targetDate"
                      className="form-control"
                      value={goal.targetDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <button type="submit" className="btn goal-submit-btn">
                      <i className="bi bi-check-circle me-2"></i>
                      {editingId ? "Update goal" : "Add goal"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-xl-8 col-lg-7">
          <div className="goals-card">
            <div className="goals-card-header">
              <i className="bi bi-list-check me-2"></i>
              Goal list
            </div>
            <div className="goals-card-body">
              <div className="table-responsive">
                <table className="goal-table">
                  <thead>
                    <tr>
                      <th>Goal</th>
                      <th>Target</th>
                      <th>Saved</th>
                      <th>Due</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {goals.length > 0 ? (
                      goals.map((g) => {
                        const saved = Number(g.currentAmount || 0);
                        const target = Number(g.targetAmount || 0);
                        const percentage = target > 0 ? Math.round((saved / target) * 100) : 0;
                        const statusClass = g.status === "Completed" ? "completed" : percentage >= 70 ? "on-track" : "needs-attention";

                        return (
                          <tr key={g.goalId}>
                            <td>
                              <div className="goal-title-cell">
                                <span className="goal-name">{g.goalName}</span>
                                <span className="goal-progress-text">{percentage}% funded</span>
                              </div>
                            </td>
                            <td>₹ {g.targetAmount}</td>
                            <td>₹ {g.currentAmount}</td>
                            <td>{g.targetDate}</td>
                            <td>
                              <span className={`goal-status-badge ${statusClass}`}>{g.status}</span>
                            </td>
                            <td>
                              <button className="btn btn-action btn-edit me-2" onClick={() => handleEdit(g)}>
                                <i className="bi bi-pencil-square"></i>
                              </button>
                              <button className="btn btn-action btn-delete" onClick={() => handleDelete(g.goalId)}>
                                <i className="bi bi-trash"></i>
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="6" className="goal-empty-state">
                          No goals found yet.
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

export default Goals;