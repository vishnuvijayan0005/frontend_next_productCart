"use client";

import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import api from "../utils/baseUrl";
import type { AxiosResponse } from "axios";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: File | string;
};

type ProductModalProps = {
  isOpen: boolean;
  onClose: () => void;
  productId?: string;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  products: Product[];
};

export default function ProductModal({
  isOpen,
  onClose,
  productId,
  setProducts,
  products,
}: ProductModalProps) {
  const token = localStorage.getItem("usertoken");
  const [product, setProduct] = useState<Product>({
    _id: "",
    title: "",
    description: "",
    price: 0,
    image: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    if (productId) {
      const p = products.find((p) => p._id === productId);
      if (p) setProduct(p);
    } else {
      setProduct({ _id: "", title: "", description: "", price: 0, image: "" });
    }
  }, [productId, products]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", product.title);
      formData.append("description", product.description);
      formData.append("price", String(product.price));

      if (product.image instanceof File) {
        formData.append("image", product.image);
      }

      let response: AxiosResponse<Product>;

      if (productId) {
        response = await api.put(`/admin/update/${productId}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        setProducts(
          products.map((p) => (p._id === productId ? response.data : p))
        );
        window.location.reload()

      } else {
        response = await api.post("/admin/product", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        setProducts([response.data, ...products]);
        window.location.reload()
      }

      onClose();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop Blur Only */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-50 via-indigo-100 to-indigo-200/80 backdrop-blur-lg p-8 text-left shadow-2xl transition-all min-h-[550px]">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title className="text-2xl font-semibold text-gray-900">
                    {productId ? "Edit Product" : "Add Product"}
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 transition"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={product.title}
                      onChange={handleChange}
                      required
                      className="mt-2 block w-full rounded-xl border border-gray-300 bg-white/80 px-4 py-2 text-sm shadow-sm placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                      placeholder="Enter product title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={product.description}
                      onChange={handleChange}
                      required
                      className="mt-2 block w-full rounded-xl border border-gray-300 bg-white/80 px-4 py-2 text-sm shadow-sm placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                      placeholder="Enter product description"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Price
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={product.price === 0 ? "" : product.price}
                      onChange={handleChange}
                      required
                      className="mt-2 block w-full rounded-xl border border-gray-300 bg-white/80 px-4 py-2 text-sm shadow-sm placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                      placeholder="Enter price"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Image
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setProduct((prev) => ({
                            ...prev,
                            image: e.target.files![0],
                          }));
                        }
                      }}
                      className="mt-2 block w-full text-sm text-gray-900 border border-gray-300 rounded-xl cursor-pointer focus:outline-none"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="mt-8 flex justify-end gap-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-6 py-2 rounded-xl border border-gray-300 bg-white/80 text-gray-700 font-medium hover:bg-white/90 shadow-sm transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className={`px-6 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-lg transition flex items-center justify-center gap-2 ${
                        loading ? "opacity-70 cursor-not-allowed" : ""
                      }`}
                    >
                      {loading ? (
                        <>
                          <svg
                            className="animate-spin h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v8H4z"
                            ></path>
                          </svg>
                          {productId ? "Updating..." : "Adding..."}
                        </>
                      ) : productId ? (
                        "Update"
                      ) : (
                        "Add"
                      )}
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
