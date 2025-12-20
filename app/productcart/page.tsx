"use client";

import { TrashIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useRouter } from "next/navigation";
import api from "../utils/baseUrl";
import toast from "react-hot-toast";

type CartItem = {
  id: string;          // cart document _id
  productId: string;  // product _id (required for delete)
  title: string;
  price: number;
  image: string;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [authorized, setAuthorized] = useState(false);
  const router = useRouter();

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("usertoken")
      : null;

  const role =
    typeof window !== "undefined"
      ? localStorage.getItem("userrole")
      : null;

  useEffect(() => {
    // 🔐 AUTH CHECK
    if (!token || role !== "user") {
      router.replace("/login");
      return;
    }

    setAuthorized(true);

    // 🛒 FETCH CART
    const fetchCartProduct = async () => {
      try {
        const result = await api.get("/cartproducts", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const cartData: CartItem[] = result.data.data.map((item: any) => ({
          id: item._id,                // cart id
          productId: item.result._id,  // product id
          title: item.result.title,
          price: item.result.price,
          image: item.result.image,
          quantity: 1,                 // backend does not send quantity
        }));

        setCart(cartData);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCartProduct();
  }, [router, token, role]);

  if (!authorized) return null;

  // ➕ Increase qty (frontend only)
  const increaseQty = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // ➖ Decrease qty (frontend only)
  const decreaseQty = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

 
  const removeItem = async (productId: string) => {
    try {
     const result= await api.delete(`/cartdelete/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
        
      });
      toast.success(result.data.message,{position:"top-right"})
      setCart((prev) =>
        prev.filter((item) => item.productId !== productId)
      );
    } catch (error) {
      console.error(error);
    }
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* CART ITEMS */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-white rounded-2xl p-4 shadow-sm"
                >
                  <div className="w-28 h-28 rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="font-semibold text-lg">
                        {item.title}
                      </h2>
                      <p className="text-indigo-600 font-semibold mt-1">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* QUANTITY */}
                      <div className="flex items-center gap-3 border rounded-xl px-3 py-1">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="hover:text-indigo-600"
                        >
                          <MinusIcon className="h-4 w-4" />
                        </button>
                        <span className="font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="hover:text-indigo-600"
                        >
                          <PlusIcon className="h-4 w-4" />
                        </button>
                      </div>

                      {/* REMOVE */}
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {cart.length === 0 && (
                <p className="text-center text-gray-500">
                  Your cart is empty 🛒
                </p>
              )}
            </div>

            {/* ORDER SUMMARY */}
            <div className="bg-white rounded-2xl p-6 shadow-sm h-fit sticky top-6">
              <h2 className="text-xl font-semibold mb-4">
                Order Summary
              </h2>

              <div className="flex justify-between text-gray-600 mb-2">
                <span>Subtotal</span>
                <span>
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between text-gray-600 mb-2">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>

              <div className="border-t my-4"></div>

              <div className="flex justify-between text-lg font-bold mb-6">
                <span>Total</span>
                <span>
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>

              <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition">
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
