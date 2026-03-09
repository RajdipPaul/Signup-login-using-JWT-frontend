import { Link } from "react-router-dom";
import Sideimg from "../Components/Sideimg";
import { useState } from "react";
import { signupUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";

const Signup = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  // const [user, setUser] = useState([]);
  const [signUpFormData, setSignUpFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phoneNumber: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await signupUser(signUpFormData);
    console.log(res);

    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard", {
      state: { message: res.message },
    });

    // setUser([...user, signUpFormData]);
    // console.log(signUpFormData);
    // console.log(user);

    setSignUpFormData({
      fullName: "",
      email: "",
      password: "",
      phoneNumber: "",
    });
  };

  const handleChange = (e) => {
    const updatedSignUpFormData = {
      ...signUpFormData,
      [e.target.name]: e.target.value,
    };
    setSignUpFormData(updatedSignUpFormData);
  };

  return (
    <div className="w-full h-full flex">
      <Sideimg />
      <div className="lg:w-2/5 w-full flex flex-col justify-center items-center">
        <form
          className="w-2/3 flex flex-col justify-between items-center gap-10"
          onSubmit={handleSubmit}
        >
          <div className="w-full flex flex-col gap-3">
            <h1 className="text-4xl font-bold tracking-wide">
              konnichiwa user !!
            </h1>
            <p className="text-base text-gray-800/70">
              Thanks for connecting with us!!
            </p>
          </div>

          <div className="w-full flex flex-col items-center gap-4">
            <input
              name="fullName"
              type="text"
              value={signUpFormData.fullName}
              placeholder="Enter full name"
              onChange={handleChange}
              className="w-full h-10 border-b-2 outline-none p-2"
              required
            />
            <input
              name="email"
              type="email"
              value={signUpFormData.email}
              placeholder="Enter email here (Eg. abc@gmail.com)"
              onChange={handleChange}
              className="w-full h-10 border-b-2 outline-none p-2"
              required
            />
            <input
              name="password"
              type="password"
              value={signUpFormData.password}
              placeholder="Enter password"
              onChange={handleChange}
              className="w-full h-10 border-b-2 outline-none p-2"
              required
            />
            <input
              name="phoneNumber"
              type="number"
              value={signUpFormData.phoneNumber}
              placeholder="Enter phone number"
              onChange={handleChange}
              className="w-full h-10 border-b-2 outline-none p-2"
              required
            />
            <br />
            <button
              type="submit"
              className="w-full h-10 text-white font-semibold border-2 rounded border-black bg-black hover:cursor-pointer"
            >
              Sign Up
            </button>
            <h6 className="text-gray-800/70">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-black underline hover:font-semibold"
              >
                Click here
              </Link>
            </h6>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
