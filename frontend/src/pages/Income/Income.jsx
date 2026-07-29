import { useState, useEffect } from "react";
import {
    addTransaction,
    getTransactions,
    deleteTransaction,
    updateTransaction
} from "../../services/incomeService";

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
            setTransactions(data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this transaction?")) {
            return;
        }

        try {

            await deleteTransaction(id);
            alert("Transaction Deleted");
            await loadTransactions();

        } catch (error) {

            console.log(error);
            alert("Delete Failed");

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
            console.log(error.response);
            console.log(error.response?.data);

            alert("Operation Failed");
        }
    };

    return (

        <div className="container-fluid income-page py-4">

            <div className="income-header mb-4">

                <h2>
                    <i className="bi bi-cash-coin me-2"></i>
                    Income Management
                </h2>

                <p className="text-muted mb-0">
                    Add, Update and Manage Income Transactions
                </p>

            </div>

            <div className="card income-card shadow-sm">

                <div className="card-header bg-success text-white">

                    <h5 className="mb-0">
                        <i className="bi bi-plus-circle me-2"></i>
                        {editingId ? "Update Income" : "Add New Income"}
                    </h5>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Amount
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="amount"
                                    value={transaction.amount}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Category
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="category"
                                    value={transaction.category}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="description"
                                    value={transaction.description}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Date
                                </label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="transactionDate"
                                    value={transaction.transactionDate}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-12">

                                <button
                                    type="submit"
                                    className="btn btn-success px-4"
                                >
                                    <i className="bi bi-check-circle me-2"></i>

                                    {editingId
                                        ? "Update Income"
                                        : "Add Income"}
                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>

            <div className="card income-card shadow-sm mt-4">

                <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">
                        <i className="bi bi-table me-2"></i>
                        Income Transactions
                    </h5>

                </div>

                <div className="card-body">

                    <div className="table-responsive">

                                            <table className="table table-hover align-middle">

                            <thead className="table-success">

                                <tr>
                                    <th>ID</th>
                                    <th>Type</th>
                                    <th>Category</th>
                                    <th>Amount</th>
                                    <th>Description</th>
                                    <th>Date</th>
                                    <th width="180">Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                {transactions.length > 0 ? (

                                    transactions.map((item) => (

                                        <tr key={item.transactionId}>

                                            <td>{item.transactionId}</td>

                                            <td>
                                                <span className="badge bg-success">
                                                    {item.transactionType}
                                                </span>
                                            </td>

                                            <td>{item.category}</td>

                                            <td className="fw-bold text-success">
                                                ₹ {item.amount}
                                            </td>

                                            <td>{item.description}</td>

                                            <td>{item.transactionDate}</td>

                                            <td>

                                                <button
                                                    className="btn btn-warning btn-sm me-2"
                                                    onClick={() => handleEdit(item)}
                                                >
                                                    <i className="bi bi-pencil-square"></i>
                                                </button>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(item.transactionId)}
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="text-center text-muted py-4"
                                        >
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

    );

}

export default Income;