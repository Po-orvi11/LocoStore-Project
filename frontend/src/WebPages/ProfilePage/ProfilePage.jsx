import BackNav from "../../OuterParts/BackNav";
import Footer from "../../OuterParts/Footer";
import UserDetails from "./UserDetail";
import MgmtDetails from "./MgmtDetails";

import { useEffect, useState } from "react";
import axios from "axios";
export default function ProfilePage() {
  const [user, setUser] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:3000/profile", {
        withCredentials: true,
      })
      .then((res) => {
        setUser(res.data); 
      })
      .catch((err) => console.log(err));
  }, []);
  return (
      <div className="min-h-screen flex flex-col ">
        <BackNav backLink={"/"} />

        <main className="flex-1 flex">
        <div className="flex flex-col  md:grid md:grid-cols-4   gap-4 flex-1 p-4">
          <div className="bg-gray-200 flex flex-col  justify-top sm:gap-2 lg:p-4 pt-3 shadow-xl ">
            <UserDetails />
          </div>
          <div className="bg-gray-100 col-span-3 p-5 shadow-xl flex-1">
            <MgmtDetails user={user} />
          </div>
        </div>
        </main>

        <Footer />
      </div>
  );
}
// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function ProfilePage() {
//   const [username, setUsername] = useState("");

//   useEffect(() => {
//     axios
//       .get("http://localhost:3000/profile", {
//         withCredentials: true,
//       })
//       .then((res) => {
//         console.log(res.data);
//         setUsername(res.data.user); // 👈 string aa rahi hai
//       })
//       .catch((err) => console.log(err));
//   }, []);

//   return <div>{username ? `Welcome ${username}` : "Loading..."}</div>;
// }
