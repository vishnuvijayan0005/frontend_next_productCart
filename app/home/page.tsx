"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/Productcard";
import Footer from "../components/Footer";
import ProductModal from "../components/ProductModal";
import api from "../utils/baseUrl";
import { useRouter } from "next/navigation";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: File | string;
};


export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  const productsPerPage = 6;
  const router = useRouter();
const [authroized,setAuthorized]=useState<boolean>(false)
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem("usertoken");
        const role = localStorage.getItem("userrole");
        setIsAdmin(role === "admin");

        if (!token) {
          router.replace("/login");
         
        }
        else{
            setAuthorized(true)
        }
        

        const res = await api.get("/admin", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // simulate short delay
        setTimeout(() => {
          setProducts(res.data.data);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);
  if(!authroized){
            return null
        }

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(products.length / productsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <>
      <Navbar />

      {loading ? (
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 border-4 border-indigo-600 border-dashed rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-700 font-medium text-lg">Loading products...</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center w-full mt-6">
          {/* Add Product Button */}
          {isAdmin && (
            <div className="w-full max-w-6xl flex justify-end mb-4">
              <button
                onClick={() => setShowAddModal(true)}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 transition"
              >
                Add Product
              </button>
            </div>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
            <ProductCard products={currentProducts} setProducts={setProducts} />
          </div>

          {/* Pagination Buttons */}
          <div className="flex mt-6 space-x-2 justify-center">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => paginate(num)}
                className={`px-3 py-1 rounded ${
                  currentPage === num
                    ? "bg-gray-900 text-white"
                    : "bg-gray-200 text-gray-900"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <ProductModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          setProducts={setProducts}
          products={products}
        />
      )}

      <Footer />
    </>
  );
}
