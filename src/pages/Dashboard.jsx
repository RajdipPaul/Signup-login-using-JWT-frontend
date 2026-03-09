import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const location = useLocation();
  const [showModal, setShowModal] = useState(true);
  // console.log("Heladd");

  // useEffect(() => {
  //   if (location.state?.message) {
  //     setShowModal(true);
  //   }
  // }, [location.state]);

  const [user, setUser] = useState(null);
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  return (
    <div className="w-full h-full flex text-2xl ">
      <div className="w-1/7 h-full flex flex-col justify-start items-center border-r px-2">
        <a href="#" className="w-full text-center border-b py-2">
          Profile
        </a>
        <a href="#" className="w-full text-center border-b py-2">
          Gallery
        </a>
        <a href="#" className="w-full text-center border-b py-2">
          Charts
        </a>
        <a href="#" className="w-full text-center border-b py-2">
          Something
        </a>
      </div>

      <div className="w-6/7 h-full font-semibold px-3">
        <div className="text-4xl font-bold py-1">
          Welcome {user?.fullName} !!
        </div>
        <hr />
        {user && (
          <div className="w-full grid grid-cols-2 gap-4">
            <div className="w-full flex flex-col justify-between py-3">
              <label className="text-xl text-[#0084ff]">Full Name</label>
              <input
                type="text"
                value={user.fullName}
                className="w-full p-2 border border-[#0084ff] rounded-md outline-none"
                readOnly
              />
            </div>
            <div className="w-full flex flex-col justify-between py-3">
              <label className="text-xl text-[#0084ff]">Email</label>
              <input
                type="text"
                value={user.email}
                className="w-full p-2 border border-[#0084ff] rounded-md outline-none"
                readOnly
              />
            </div>
            <div className="w-full flex flex-col justify-between py-3">
              <label className="text-xl text-[#0084ff]">Phone Number</label>
              <input
                type="text"
                value={user.phoneNumber}
                className="w-full p-2 border border-[#0084ff] rounded-md outline-none"
                readOnly
              />
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="w-screen h-screen flex justify-center items-center absolute top-1/2 left-1/2 -translate-1/2 bg-black/80">
          <div className="w-130 h-3/10 bg-white/90 flex flex-col justify-center items-center gap-10 rounded-md p-6">
            <p className="text-3xl font-medium">{location.state.message}</p>
            <button
              onClick={() => setShowModal(false)}
              className="font-medium tracking-wide border border-black rounded-md px-4 py-2 self-end bg-red-600/70 hover:bg-red-500 focus:scale-80 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
