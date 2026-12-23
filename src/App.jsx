import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import Checking from "./pages/bank/Checking";
import Savings from "./pages/bank/Savings";
import AllUserList from "./pages/admin/AllUserList";
import UserDetails from "./pages/admin/UserDetails";
import Cards from "./pages/bank/Cards";
import Statistics from "./pages/admin/Statistics";
import Prizes from "./pages/admin/Prizes";
import AccountPage from "./pages/auth/AccountPage";
import Transfers from "./pages/admin/Transfers";
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route
          path="/checkings"
          element={
            <ProtectedRoute>
              <Checking />
            </ProtectedRoute>
          }
        />
        <Route
          path="/savings"
          element={
            <ProtectedRoute>
              <Savings />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admins"
          element={
            <ProtectedRoute>
              <AllUserList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admins/:userId"
          element={
            <ProtectedRoute>
              <UserDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cards"
          element={
            <ProtectedRoute>
              <Cards />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admins/statistics"
          element={
            <ProtectedRoute>
              <Statistics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admins/prizes"
          element={
            <ProtectedRoute>
              <Prizes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <AccountPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admins/transfers"
          element={
            <ProtectedRoute>
              <Transfers />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
