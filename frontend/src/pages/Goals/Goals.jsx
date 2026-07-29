import { useEffect, useState } from "react";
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
            setGoals(data);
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

    return (

        <div className="container-fluid goals-page py-4">

            <div className="goals-header mb-4">

                <h2>
                    <i className="bi bi-bullseye me-2"></i>
                    Financial Goals
                </h2>

                <p className="text-muted mb-0">
                    Create and Track Your Financial Goals
                </p>

            </div>

            <div className="card goals-card shadow-sm">

                <div className="card-header bg-primary text-white">

                    <h5 className="mb-0">

                        <i className="bi bi-plus-circle me-2"></i>

                        {editingId
                            ? "Update Goal"
                            : "Add New Goal"}

                    </h5>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Goal Name
                                </label>

                                <input
                                    type="text"
                                    name="goalName"
                                    className="form-control"
                                    value={goal.goalName}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Target Amount
                                </label>

                                <input
                                    type="number"
                                    name="targetAmount"
                                    className="form-control"
                                    value={goal.targetAmount}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Current Amount
                                </label>

                                <input
                                    type="number"
                                    name="currentAmount"
                                    className="form-control"
                                    value={goal.currentAmount}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Target Date
                                </label>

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

                                <button
                                    type="submit"
                                    className="btn btn-primary px-4"
                                >
                                    <i className="bi bi-check-circle me-2"></i>

                                    {editingId
                                        ? "Update Goal"
                                        : "Add Goal"}

                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>

            <div className="card goals-card shadow-sm mt-4">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">
                        <i className="bi bi-table me-2"></i>
                        Goal List
                    </h5>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                                              <table className="table table-hover align-middle">

                            <thead className="table-primary">

                                <tr>
                                    <th>Goal</th>
                                    <th>Target Amount</th>
                                    <th>Saved Amount</th>
                                    <th>Target Date</th>
                                    <th>Status</th>
                                    <th width="180">Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                {goals.length > 0 ? (

                                    goals.map((g) => (

                                        <tr key={g.goalId}>

                                            <td className="fw-semibold">
                                                {g.goalName}
                                            </td>

                                            <td className="text-primary fw-bold">
                                                ₹ {g.targetAmount}
                                            </td>

                                            <td className="text-success fw-bold">
                                                ₹ {g.currentAmount}
                                            </td>

                                            <td>{g.targetDate}</td>

                                            <td>

                                                <span
                                                    className={`badge ${
                                                        g.status === "Completed"
                                                            ? "bg-success"
                                                            : "bg-warning text-dark"
                                                    }`}
                                                >
                                                    {g.status}
                                                </span>

                                            </td>

                                            <td>

                                                <button
                                                    className="btn btn-warning btn-sm me-2"
                                                    onClick={() => handleEdit(g)}
                                                >
                                                    <i className="bi bi-pencil-square"></i>
                                                </button>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(g.goalId)}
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
                                            No Goals Found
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

export default Goals;