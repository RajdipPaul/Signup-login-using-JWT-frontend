import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const navigate = useNavigate();
  isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);

    navigate("/");
  };

  return (
    <nav className="w-full h-20 flex justify-between items-center text-xl font-semibold tracking-wider bg-black/80 text-white/95 px-10 sm:text-2xl">
      <Link to="/" className="hover:underline p-1">
        Home
      </Link>
      {isLoggedIn ? (
        <button className="hover:underline p-1" onClick={handleLogout}>
          Log out
        </button>
      ) : (
        <div className="flex justify-center items-center gap-3 sm:gap-15">
          <Link to="/login" className="hover:underline p-1">
            Login
          </Link>
          <Link to="/signup" className="hover:underline p-1">
            Sign up
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
