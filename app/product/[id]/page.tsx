"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import api from "@/app/utils/baseUrl";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: string; // optional & safe
};

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem("usertoken");

        const res = await api.get(`/admin/product/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = res.data.data;

        // normalize image (IMPORTANT)
        setProduct({
          ...data,
          image: data.image || undefined,
        });
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  /* ---------- Loading ---------- */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading product...
      </div>
    );
  }

  /* ---------- Not Found ---------- */
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-2xl shadow-lg">

        {/* IMAGE */}
        <div className="relative h-[420px] bg-gray-50 rounded-xl overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.title}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              No image available
            </div>
          )}
        </div>

        {/* DETAILS */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold">{product.title}</h1>
            <p className="mt-4 text-gray-600">{product.description}</p>

            <p className="mt-6 text-3xl font-semibold text-indigo-600">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => router.push("/home")}
              className="w-full border px-6 py-3 rounded-lg hover:bg-gray-50"
            >
              ← Back
            </button>

            <button className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
