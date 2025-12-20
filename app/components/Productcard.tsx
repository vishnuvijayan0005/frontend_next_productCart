"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../utils/baseUrl";
import Deletemodal from "./Deletemodal";
import ProductModal from "./ProductModal";
import toast from "react-hot-toast";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: File | string;
};

type ProductCardProps = {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
};

const ProductCard = ({ products, setProducts }: ProductCardProps) => {
  const router = useRouter();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [userRole, setUserRole] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(null);


  
  useEffect(() => {
    setUserRole(localStorage.getItem("userrole"));
    setToken(localStorage.getItem("usertoken"))
  }, []);

  const isAdmin = userRole === "admin";
  const isUser = userRole === "user";

  // ---------- VIEW ----------
  const openView = (id: string) => {
    router.push(`/product/${id}`);
  };

  // ---------- EDIT ----------
  const openEditmodal = (id: string) => {
    setSelectedId(id);
    setShowEditModal(true);
  };

  // ---------- DELETE ----------
  const opendeletemodal = (id: string) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  const handledelete = async () => {
    try {
      await api.delete(`/admin/deleteproduct/${selectedId}`);
      setProducts((prev) => prev.filter((p) => p._id !== selectedId));
      setShowDeleteModal(false);
    } catch (error) {
      console.log(error);
    }
  };
// --------cart---------

const cartproducthandle = async (id: string) => {
  try {
    const request = api.post(
      `/cart/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    toast.promise(
      request,
      {
        loading: "Adding to cart...",
        success: (res) => res.data.message || "Added to cart",
        error: (err) =>
          err.response?.data?.message || "Product already in cart",
        
      },
    );

    await request; // optional if you need to wait
  } catch (error) {
    console.error(error);
  }
};

  return (
    <>
      {products.map((product) => (
        <div
          key={product._id}
          className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white shadow-md hover:shadow-xl transition"
        >
          {/* IMAGE */}
          <div className="relative h-52 w-full overflow-hidden rounded-t-2xl bg-gray-100">
            <img
              src={product.image as string}
              alt={product.title}
              className="h-full w-full object-contain p-4 hover:scale-105 transition"
            />
          </div>

          {/* CONTENT */}
          <div className="p-5 flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {product.title}
            </h3>

            <p className="text-xl font-bold text-emerald-600 mt-2">
              ₹{product.price}
            </p>

            <p className="text-sm text-gray-600 mt-2 line-clamp-2">
              {product.description}
            </p>

            <div className="mt-5 flex gap-2">
  {/* VIEW – Primary */}
  <button
    onClick={() => openView(product._id)}
    className="
      flex-1 rounded-lg 
      bg-gray-900 
      py-2.5 
      text-sm font-semibold text-white
      transition-all
      hover:bg-gray-800
      active:scale-[0.98]
    "
  >
    View
  </button>

  {/* USER – ADD TO CART */}
  {isUser && (
    <button
      className="
        flex-1 rounded-lg 
        bg-indigo-50 
        py-2.5 
        text-sm font-semibold text-indigo-600
        transition-all
        hover:bg-indigo-100
        active:scale-[0.98]
      "
      onClick={()=>cartproducthandle(product._id)}
    >
      Add to Cart
    </button>
  )}

  {/* ADMIN – EDIT */}
  {isAdmin && (
    <button
      onClick={() => openEditmodal(product._id)}
      className="
        flex-1 rounded-lg 
        bg-indigo-50 
        py-2.5 
        text-sm font-semibold text-indigo-600
        transition-all
        hover:bg-indigo-100
        active:scale-[0.98]
      "
    >
      Edit
    </button>
  )}
</div>


            {/* ADMIN → DELETE */}
            {isAdmin && (
              <button
                onClick={() => opendeletemodal(product._id)}
                className="mt-3 w-full rounded-xl border border-red-500 py-2 text-sm font-medium text-red-500 hover:bg-red-50 transition"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      ))}

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <Deletemodal
          selectedId={selectedId}
          setShowdeletemodal={setShowDeleteModal}
          onDelete={handledelete}
        />
      )}

      {/* EDIT MODAL */}
      {showEditModal && (
        <ProductModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          productId={selectedId}
          setProducts={setProducts}
          products={products}
        />
      )}
    </>
  );
};

export default ProductCard;
