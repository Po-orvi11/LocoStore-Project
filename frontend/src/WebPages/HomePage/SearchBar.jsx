import { Search } from "lucide-react";
export default function SearchBar() {
  return (
    <>
     
      <div className="relative group  flex items-center">

         <label className="absolute left-3 z-10 cursor-pointer  whitespace-nowrap text-gray-200 ">
        {" "}
        <Search size={20} />{" "}
      </label>
                
        
        <input
          type="text"
          name="search"
          className=" transition-all duration-300

          w-0 opacity-0
          group-hover:w-52 group-hover:opacity-100 
          group-hover: pl-2

          sm:w-52 sm:opacity-100 sm:pl-10

          pl-2 pr-3 py-1.5 
          rounded-lg border border-gray-300
          text-gray-200 outline-none
          focus:ring-2 focus:ring-gray-500

          overflow-hidden"
        />

       
      </div>
    </>
  );
}
