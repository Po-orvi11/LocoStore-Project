import BackNav from "../OuterParts/BackNav";
import Footer from "../OuterParts/Footer";
import Header from "./Header";
import ManageDashBoard from "./ManageDashBoard";
import {useState} from "react"
// export default function Dashboard() {
//   return (
//     <div className="h-screen bg-amber-200">
//       <BackNav backLink={"/profile"} />
//       <Header />
//       {/* Manage Product */}
//       <Product />
//       {/* See Orders */}
//     </div>
//   );
// }
export default function Dashboard() {
  const [view, setView] = useState("manage");

  return (
    <div className="min-h-screen flex flex-col relative bg-gray-100">
      <BackNav backLink={"/profile"} />
      <div className="flex-1">
      <Header setView={setView} />
      <ManageDashBoard type={view} setView={setView} />
      </div>
      <Footer />
    </div>
  );
}
