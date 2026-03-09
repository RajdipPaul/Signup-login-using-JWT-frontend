import { Link } from "react-router-dom";
import Sideimg from "../Components/Sideimg";
import { useState } from "react";
import { loginUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const [loginFormData, setLoginFormData] = useState({
    email: "",
    password: "",
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    console.log(loginFormData);

    const res = await loginUser(loginFormData);
    console.log(res);

    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");

    localStorage.setItem("user", JSON.stringify(res.user));

    navigate("/dashboard", {
      state: { message: res.message },
    });

    setLoginFormData({
      email: "",
      password: "",
    });
  };

  const handleInputChange = (e) => {
    setLoginFormData({ ...loginFormData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full h-full flex">
      <Sideimg />
      <div className="lg:w-2/5 w-full flex flex-col justify-center items-center">
        <form
          className="w-2/3 flex flex-col justify-between items-center gap-10"
          onSubmit={handleLoginSubmit}
        >
          <div className="w-full flex flex-col gap-3">
            <h1 className="text-4xl font-bold tracking-wide">
              Welcome back !!
            </h1>
            <p className="text-base text-gray-800/70">
              Don`t have an account?{" "}
              <Link
                to="/signup"
                className="text-black underline hover:font-semibold"
              >
                Create a new account now
              </Link>
              <br />
              It`s FREE! and takes less than a minute
            </p>
          </div>

          <div className="w-full flex flex-col items-center gap-4">
            <input
              type="email"
              name="email"
              placeholder="Enter email here (Eg. abc@gmail.com)"
              value={loginFormData.email}
              onChange={handleInputChange}
              className="w-full h-10 border-b-2 outline-none  p-2"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={loginFormData.password}
              onChange={handleInputChange}
              className="w-full h-10 border-b-2 outline-none p-2"
              required
            />
            <br />
            <button
              type="submit"
              className="w-full h-10 text-white font-semibold border-2 rounded border-black bg-black hover:cursor-pointer"
            >
              Login
            </button>
            <h6 className="text-gray-800/70">
              Forget password?{" "}
              <a href="#" className="text-black underline hover:font-semibold">
                Click here
              </a>
            </h6>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
