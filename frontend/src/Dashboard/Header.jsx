import { Plus, Boxes, ClipboardList } from "lucide-react";


export default function Header({ setView }) {
  return (
    
      <div className="flex justify-evenly items-center">
        <button
          onClick={() => setView("manage")}
          className=" m-4 flex flex-col items-center group hover:text-gray-900 text-gray-600"
        >
          <div className="bg-white rounded-full h-12.5 w-12.5 flex justify-center items-center shadow-lg">
            <Boxes size={40} />
          </div>
          <p className="font-medium"> Manage Products</p>
        </button>
        <button
          onClick={() => setView("add")}
          className=" m-4 flex flex-col items-center group hover:text-gray-900 text-gray-600"
        >
          <div className="bg-white rounded-full h-12.5 w-12.5 flex justify-center items-center shadow-lg">
            <Plus size={40} />
          </div>
          <p className="font-medium"> Add Product</p>
        </button>
        <button
          onClick={() => setView("orders")}
          className=" m-4 flex flex-col items-center group hover:text-gray-900 text-gray-600"
        >
          <div className="bg-white rounded-full h-12.5 w-12.5 flex justify-center items-center shadow-lg">
            <ClipboardList size={40} />
          </div>
          <p className="font-medium"> See Orders</p>
        </button>
      </div>
    
  );
}
