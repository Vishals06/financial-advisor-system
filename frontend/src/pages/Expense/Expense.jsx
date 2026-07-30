import { useState, useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import {
    addTransaction,
    getTransactions,
    deleteTransaction,
    updateTransaction
} from "../../services/expenseService";

import "../../CSS/Expense.css";

function Expense() {

    const [transaction, setTransaction] = useState({
        amount: "",
        category: "",
        description: "",
        transactionType: "EXPENSE",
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

            setTransactions(
                data.filter(
                    (item) => item.transactionType === "EXPENSE"
                )
            );

        } catch (error) {
            console.log(error);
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

                alert("Expense Updated Successfully");

                setEditingId(null);

            } else {

                await addTransaction(transaction);

                alert("Expense Added Successfully");

            }

            await loadTransactions();

            setTransaction({
                amount: "",
                category: "",
                description: "",
                transactionType: "EXPENSE",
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
            transactionType: item.transactionType,
            transactionDate: item.transactionDate
        });

        setEditingId(item.transactionId);

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this expense?")) return;

        try {

            await deleteTransaction(id);

            alert("Expense Deleted");

            await loadTransactions();

        } catch (error) {

            console.log(error);

            alert("Delete Failed");

        }
    };

    return (
        <Layout>
            <div className="container-fluid expense-page py-4">

                <div className="expense-header mb-4">
                    <h2>
                        <i className="bi bi-credit-card-2-front me-2 text-danger"></i>
                        Expense Management
                    </h2>
                    <p className="text-muted mb-0">
                        Add, Update and Manage Expense Transactions
                    </p>
                </div>

                {/* Form Card */}
                <div className="card shadow-sm mb-4">
                    <div className="card-header bg-danger text-white">
                        <h5 className="mb-0">
                            <i className="bi bi-plus-circle me-2"></i>
                            {editingId ? "Update Expense" : "Add New Expense"}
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
                                        placeholder="e.g. Food, Bills"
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
                                    <button type="submit" className="expense-submit-btn">
                                        <i className="bi bi-check-circle me-2"></i>
                                        {editingId ? "Update Expense" : "Add Expense"}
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
                            Expense Transactions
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
                                        transactions.map((item) => (
                                            <tr key={item.transactionId}>
                                                <td className="py-3 px-4 fw-semibold">{item.transactionId}</td>
                                                <td className="py-3">
                                                    <span className="badge bg-danger px-3 py-2 rounded-pill">
                                                        {item.transactionType}
                                                    </span>
                                                </td>
                                                <td className="py-3 fw-semibold">{item.category}</td>
                                                <td className="py-3 fw-bold text-danger">
                                                    ₹ {Number(item.amount).toLocaleString('en-IN')}
                                                </td>
                                                <td className="py-3 text-muted">{item.description}</td>
                                                <td className="py-3">{item.transactionDate}</td>
                                                <td className="py-3 text-center">
                                                    <button
                                                        type="button"
                                                        className="btn-action-edit me-2"
                                                        onClick={() => handleEdit(item)}
                                                        title="Edit Expense"
                                                    >
                                                        <i className="bi bi-pencil-square"></i>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn-action-delete"
                                                        onClick={() => handleDelete(item.transactionId)}
                                                        title="Delete Expense"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="text-center text-muted py-4">
                                                No Expense Transactions Found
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

export default Expense;