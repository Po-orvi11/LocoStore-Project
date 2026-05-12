import { Link } from "react-router-dom";
import { CircleUserRound } from 'lucide-react';
import SearchBar from "./SearchBar";
export default function Navbar() {
  return (
    <>
      <div className="w-full p-4 md:px-8 items-center bg-primary flex gap-3 justify-between">
        
        <Link to={"/"} className="md:text-3xl text-xl font-medium text-gray-100 font-mono">
          LocoStore
        </Link>
        {"   "}

        <div className=" flex justify-between items-center gap-6 ">
          <SearchBar />
          <Link to={"/login"} className=" hidden font-medium">
            signup
          </Link>
          <Link to={"/profile"} className="font-medium text-gray-200 ">
            <CircleUserRound size={25}/>
          </Link>
        </div>
      </div>
    </>
  );
}
