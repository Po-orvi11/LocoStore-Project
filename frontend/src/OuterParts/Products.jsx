import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Products() {
 
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get("http://localhost:3000/products", {
          withCredentials: true, 
        });
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="py-10 xl:px-15 lg:px-10 sm:px-8 px-6  grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xl:gap-10 sm:gap-8 gap-5 ">
      {data.map((item) => (
        <Link
          to={`/products/${item._id}`}
          key={item._id}
          className="flex flex-col border p-2 border-amber-950 rounded-lg overflow-hidden bg-white"
        >
          <img src={item.image} className="w-full lg:h-70 sm:h-55 h-37 object-cover" />

          <div className="p-1 sm:p-2">
            <p className="font-semibold">{item.name}</p>
            <p className="text-sm text-gray-600">⭐ {item.rating} Rating</p>
            <p className="font-semibold">{item.description}</p>
            <p className="text-sm text-gray-600"> {item.discount} %Discount</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
