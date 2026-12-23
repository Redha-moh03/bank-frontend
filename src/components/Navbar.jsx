import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { logout, user } = useAuth();
  return (
    <nav>
      <Link to="/">Homepage</Link>
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          {user.role === "admin" ? (
            <>
              <Link to="/admins">Users</Link>
              <Link to="/admins/statistics">Statistics</Link>
              <Link to="/admins/prizes">Prizes</Link>
              <Link to="/admins/transfers">Transfers</Link>
            </>
          ) : (
            <>
              <Link to="/savings">Savings</Link>
              <Link to="/checkings">Checking</Link>
              <Link to="/cards">Cards</Link>
            </>
          )}
          <Link to="/account">My account</Link>
          <button onClick={logout}>Sign Out</button>
        </>
      ) : (
        <>
          <Link to="/sign-up">Sign Up</Link>
          <Link to="/sign-in">Sign In</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
