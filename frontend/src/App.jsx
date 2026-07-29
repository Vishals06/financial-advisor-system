import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Income from "./pages/Income/Income";
import Expense from "./pages/Expense/Expense";
import Goals from "./pages/Goals/Goals";
import Reports from "./pages/Reports/Reports";
import Reminder from "./pages/Reminder/Reminder";
import Notification from "./pages/Notification/Notification";
import Investment from "./pages/Investment/Investment";
import FinancialPlanner from "./pages/Planner/FinancialPlanner";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/planner" element={<FinancialPlanner />} />

        <Route path="/income" element={<Income />} />
        <Route path="/expense" element={<Expense />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/reminders" element={<Reminder />} />
        <Route path="/notifications" element={<Notification />} />
        <Route path="/investment" element={<Investment />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;