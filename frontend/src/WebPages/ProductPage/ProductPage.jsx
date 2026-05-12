import Footer from "../../OuterParts/Footer";
import Comments from "./Comments";
import ProductDesc from "./ProductDesc";
import BackNav from "../../OuterParts/BackNav";

export default function ProfilePage() {
  return (
    <>
    <div className="min-h-screen flex flex-col">
      <BackNav backLink={"/"} />
      <main className="flex-1 bg-gray-100 p-4 ">
      <ProductDesc />
      <Comments />
      </main>
      <Footer />
      </div>
    </>
  );
}
