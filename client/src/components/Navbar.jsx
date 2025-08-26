import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const isLoggedIn = localStorage.getItem("token"); // or use context/state

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-purple-600">HabitLab</Link>
      <div className="space-x-4">
        {isLoggedIn ? (
          <>
            <Link to="/dashboard" className="text-sm font-medium text-gray-700 hover:text-purple-600">Dashboard</Link>
            <button onClick={handleLogout} className="text-sm font-medium text-gray-700 hover:text-red-500">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-purple-600">Login</Link>
            <Link to="/register" className="text-sm font-medium text-gray-700 hover:text-purple-600">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
