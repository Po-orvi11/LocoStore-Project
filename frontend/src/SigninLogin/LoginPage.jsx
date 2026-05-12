import { Link, useNavigate } from "react-router-dom"; // <-- import useNavigate
import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios"; // Make sure axios is imported
export default function LoginPage() {
  const navigate = useNavigate();
  const parameters = [
    {
      id: 1,
      labelid: "email",
      label: "Email",
      type: "email",
    },
    {
      id: 2,
      labelid: "password",
      label: "Password",
      type: "password",
    },
  ];

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/login",
        {
          email: user.email,
          password: user.password,
        },
        { withCredentials: true },
      );

      console.log(res.data);

      if (res.data.success) {
        console.log("Login successful");
        navigate("/");
      } else {
        console.log("Login failed");
      }
    } catch (err) {
      console.log("Error:", err);
    }

    setUser({
      email: "",
      password: "",
    });
  };

  return (
    <>
    
      <div className="flex justify-center items-center min-h-screen w-full p-4 bg-secondary">

          <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4 }}
      className="flex justify-center items-center min-h-screen w-full p-4 bg-secondary"
    >
        
        <div className="flex flex-col md:flex-row w-[90%] sm:w-[80%] lg:w-[75%] xl:w-[65%]  bg-primary overflow-hidden border border-gray-400 shadow-xl rounded-4xl md:rounded-4xl ">

        <div className=" flex flex-col md:w-[60%] text-center rounded-4xl items-center justify-center  md:rounded-xl border border-gray-400 shadow-xl bg-gray-100 md:py-12 xl:px-20  sm:px-13 p-8">

          <h1 className="lg:text-2xl sm:text-xl text-lg  md:mb-8 mb-5 text-center text-secondary font-bold"> Login to Locostore </h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
            {parameters.map((key) => (
              <div className="flex flex-col gap-2" key={key.labelid}>
                <label className="md:w-40 text-left text-sm font-medium">
                  {key.label}
                </label>
                <input
                  type={key.type}
                  name={key.labelid}
                  value={user[key.labelid]}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      [e.target.name]: e.target.value,
                    })
                  }
                  className="w-full md:flex-1 rounded-lg border border-gray-400 md:px-3 md:py-2 py-1  "
                ></input>
              </div>
            ))}

            <p className="sm:text-base text-sm md:mt-6 mt-5">
              {" "}
              Haven't an account ?
              <Link to="/signup" className="text-blue-600">
                {" "}
                Signup
              </Link>
            </p>

            <button
              type="submit"
              className=" w-full md:p-2 text-white bg-blue-600 rounded-md sm:text-base text-sm hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>
        </div>

         <div className=" md:w-[40%] flex justify-center items-center  text-gray-100 lg:p-12  md:p-6  p-4">


           <div className=" font-semibold sm:text-2xl  text-lg md:hidden">
        Welcome Back ! 
        </div>


          <div className=" font-bold xl:text-5xl md:text-4xl hidden md:block">
        Hello, <br/>Friend! 
        
         <div className="xl:text-xl lg:text-base md:text-sm mt-5 text-gray-200">
        Your Neighborhood Stores, All in One Place.<br/>

         <button
              type="button"
              className=" p-2 lg:px-6 text-white bg-secondary/25 text-sm mt-15 rounded-md border border-secondary-200 hover:bg-secondary transition"
            >
              Explore
            </button>
        </div>


        </div>

        </div>

        </div>
        </motion.div>
      </div>
    </>
  );
}
