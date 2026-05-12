import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
export default function SignupPage() {
  const navigate = useNavigate();
  const parameters = [
    {
      id: 1,
      labelid: "username",
      label: "Username",
      type: "text",
    },
    {
      id: 2,
      labelid: "email",
      label: "Email",
      type: "text",
    },
    {
      id: 3,
      labelid: "password",
      label: "Password",
      type: "password",
    },
  ];

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/signup",
        {
          username: user.username,
          email: user.email,
          password: user.password,
        },
        {
          withCredentials: true, // ye zaruri hai cookies ke liye
        },
      );
      console.log(res);
      if (res.data.success) {
        setUser({ username: "", email: "", password: "" });
        navigate("/");
      }

      console.log(res.data);
    } catch (err) {
      console.log(err.response.data.message); // "User already exists"
    }
  };

  return (
    <>
      <div className="flex justify-center items-center min-h-screen w-full p-4 bg-secondary">

             <motion.div
        initial={{ x: -80, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{
    duration: 0.5,
    ease: "easeOut",
  }}

      className="flex justify-center items-center min-h-screen w-full p-4 bg-secondary"
    >

        <div className="flex flex-col md:flex-row w-[90%] sm:w-[80%] lg:w-[75%] xl:w-[65%]  bg-primary overflow-hidden border border-gray-400 shadow-xl rounded-4xl md:rounded-4xl ">

        <div className=" md:w-[40%] flex justify-center items-center text-gray-100 lg:p-12  md:p-6  p-4">


           <div className=" font-semibold sm:text-2xl  text-l md:hidden">
        Welcome To LocoStore. 
        </div>


          <div className=" font-bold xl:text-4xl lg:text-3xl md:text-2xl hidden md:block">
        Welcome To, <br/>LocoStore. 
        
         <div className="xl:text-xl lg:text-base md:text-sm mt-5 text-gray-200">
        From Your Neighborhood to Your Doorstep.<br/>

         <button
              type="button"
              className=" p-2 lg:px-6 text-white bg-secondary/25 text-sm mt-15 rounded-md border border-secondary-200 hover:bg-secondary transition"
            >
              Explore
            </button>
        </div>


        </div>

        </div>

        <div className=" flex flex-col md:w-[60%] text-center rounded-4xl items-center justify-center  md:rounded-xl border border-gray-400 shadow-xl bg-gray-100 md:py-10 xl:px-20  sm:px-12 p-7">


          <h1 className="lg:text-2xl sm:text-xl text-lg md:mb-5 mb-3 text-center text-secondary font-bold"> Create Account </h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
            {parameters.map((key) => (
              <div className="flex flex-col gap-2 " key={key.labelid}>
                <label
                  className="md:w-40 text-left text-sm font-medium"
                  htmlFor={key.labelid}
                >
                  {key.label}
                </label>
                <input
                  type={key.type}
                  name={key.labelid}
                  value={user[key.labelid] || ""}
                  id={key.labelid}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      [e.target.name]: e.target.value,
                    })
                  }
                  className="w-full md:flex-1 rounded-lg border border-gray-400 md:px-3 md:py-2 py-1 "
                />
              </div>
            ))}
            <p className="sm:text-base text-sm">
              {" "}
              Already have an account ?
              <Link to="/login" className="text-blue-600 ml-1 ">
                {" "}
                Login
              </Link>
            </p>
            <button
              type="submit"
              className="w-full md:p-2 text-white bg-blue-600 rounded-md sm:text-base text-sm hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>
        </div>
        </div>
        </motion.div>
      </div>
    </>
  );
}
