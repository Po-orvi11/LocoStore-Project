import { ArrowLeft } from "lucide-react";
import {Link} from "react-router-dom";
export default function ProfileNav({backLink}) {
  return (
    <>
      <div className="w-full p-6 items-center bg-primary flex gap-3 justify-between">
        <Link to={backLink}>
          {" "}
          <ArrowLeft size={24} className="text-white font-bold" />
        </Link>
      </div>
    </>
  );
}
