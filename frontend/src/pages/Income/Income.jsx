import { useState, useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import {
    addTransaction,
    getTransactions,
    deleteTransaction,
    updateTransaction
} from "../../services/expenseService";

import "../../CSS/Income.css";

function Income() {
    const [transaction, setTransaction] = useState({
        amount: "",
        category: "",
        description: "",
        transactionType: "INCOME",
        transactionDate: ""
    });

    const [transactions, setTransactions] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const handleChange = (e) => {
        setTransaction({
            ...transaction,
            [e.target.name]: e.target.value
        });
    };

    const loadTransactions = async () => {
        try {
            const data = await getTransactions();

            const incomeOnly = (Array.isArray(data) ? data : []).filter((item) => {
                const itemType = item.transactionType || item.type;
                return itemType && itemType.toUpperCase() === "INCOME";
            });

            setTransactions(incomeOnly);
        } catch (error) {
            console.log("Error loading incomes:", error);
        }
    };

    useEffect(() => {
        loadTransactions();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await updateTransaction(editingId, transaction);
                alert("Income Updated Successfully");
                setEditingId(null);
            } else {
                await addTransaction(transaction);
                alert("Income Added Successfully");
            }

            await loadTransactions();

            setTransaction({
                amount: "",
                category: "",
                description: "",
                transactionType: "INCOME",
                transactionDate: ""
            });
        } catch (error) {
            console.log(error);
            alert("Operation Failed");
        }
    };

    const handleEdit = (item) => {
        setTransaction({
            amount: item.amount,
            category: item.category,
            description: item.description,
            transactionType: item.transactionType || item.type || "INCOME",
            transactionDate: item.transactionDate || item.date || ""
        });

        setEditingId(item.transactionId || item.id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this income entry?")) return;

        try {
            await deleteTransaction(id);
            alert("Income Deleted");
            await loadTransactions();
        } catch (error) {
            console.log(error);
            alert("Delete Failed");
        }
    };

    return (
        <Layout>
            <div className="container-fluid income-page py-4">
                <div className="income-header mb-4">
                    <h2>
                        <i className="bi bi-wallet2 me-2 text-success"></i>
                        Income Management
                    </h2>
                    <p className="text-muted mb-0">
                        Add, Update and Manage Income Transactions
                    </p>
                </div>

                {/* Form Card */}
                <div className="card shadow-sm mb-4">
                    <div className="card-header bg-success text-white">
                        <h5 className="mb-0">
                            <i className="bi bi-plus-circle me-2"></i>
                            {editingId ? "Update Income" : "Add New Income"}
                        </h5>
                    </div>

                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Amount</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="amount"
                                        value={transaction.amount}
                                        onChange={handleChange}
                                        placeholder="Enter amount"
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Category</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="category"
                                        value={transaction.category}
                                        onChange={handleChange}
                                        placeholder="e.g. Salary, Freelance"
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Description</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="description"
                                        value={transaction.description}
                                        onChange={handleChange}
                                        placeholder="Short description"
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="transactionDate"
                                        value={transaction.transactionDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-12 mt-4">
                                    <button type="submit" className="income-submit-btn">
                                        <i className="bi bi-check-circle me-2"></i>
                                        {editingId ? "Update Income" : "Add Income"}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Table Card */}
                <div className="card shadow-sm">
                    <div className="card-header bg-dark text-white">
                        <h5 className="mb-0">
                            <i className="bi bi-table me-2"></i>
                            Income Transactions
                        </h5>
                    </div>

                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead>
                                    <tr>
                                        <th className="py-3 px-4">ID</th>
                                        <th className="py-3">Type</th>
                                        <th className="py-3">Category</th>
                                        <th className="py-3">Amount</th>
                                        <th className="py-3">Description</th>
                                        <th className="py-3">Date</th>
                                        <th className="py-3 text-center" width="140">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {transactions.length > 0 ? (
                                        transactions.map((item) => {
                                            const id = item.transactionId || item.id;
                                            const type = item.transactionType || item.type || "INCOME";
                                            const date = item.transactionDate || item.date || "";

                                            return (
                                                <tr key={id}>
                                                    <td className="py-3 px-4 fw-semibold">{id}</td>
                                                    <td className="py-3">
                                                        <span className="badge bg-success px-3 py-2 rounded-pill">
                                                            {type}
                                                        </span>
                                                    </td>
                                                    <td className="py-3 fw-semibold">{item.category}</td>
                                                    <td className="py-3 fw-bold text-success">
                                                        ₹ {Number(item.amount).toLocaleString('en-IN')}
                                                    </td>
                                                    <td className="py-3 text-muted">{item.description}</td>
                                                    <td className="py-3">{date}</td>
                                                    <td className="py-3 text-center">
                                                        <button
                                                            type="button"
                                                            className="btn-action-edit me-2"
                                                            onClick={() => handleEdit(item)}
                                                            title="Edit Income"
                                                        >
                                                            <i className="bi bi-pencil-square"></i>
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn-action-delete"
                                                            onClick={() => handleDelete(id)}
                                                            title="Delete Income"
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="text-center text-muted py-4">
                                                No Income Transactions Found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default Income;