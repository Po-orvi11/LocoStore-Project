import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CircleUserRound } from 'lucide-react';
export default function UserDetails() {
  const navigate = useNavigate();
  const handleLogout = async () => {
    await axios.post(
      "http://localhost:3000/logout",
      {},
      {
        withCredentials: true,
      },
    );
    navigate("/login");
  };

  return (
    <>
      <div className="p-1 pl-5 flex gap-2 ">
        <CircleUserRound size={30} className="text-gray-500"/>
        <p className="lg:text-2xl text-gray-500 font-semibold">Username</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2  p-4 w-full">
        <button className="w-[40%] md:w-full p-5 rounded bg-white shadow-lg">
          Orders
        </button>
        <button className="w-[40%] md:w-full p-5 rounded bg-white shadow-lg">
          Wishlist
        </button>
        <button className="w-[40%] md:w-full p-5 rounded bg-white shadow-lg">
          Coupons
        </button>
        <button className="w-[40%] md:w-full p-5 rounded bg-white shadow-lg">
          Help Center
        </button>
      </div>

      <div className="flex flex-col justify-center gap-2  p-4 w-full">
        <Link
          to={"/dashboard"}
          className="bg-white shadow-lg rounded-lg p-2 font-medium text-center"
        >
          Dashbord
        </Link>
        <button
          onClick={handleLogout}
          className="bg-white shadow-lg rounded-lg p-2 font-medium"
        >
          Logout
        </button>
      </div>
    </>
  );
}
