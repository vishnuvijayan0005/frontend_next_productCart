"use client";

import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import api from "../utils/baseUrl";
import { useFormik } from "formik";
import * as Yup from "yup";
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
  const token = typeof window !== "undefined"
    ? localStorage.getItem("usertoken")
    : null;

  const [loading, setLoading] = useState(false);

  // Get existing product for editing
  const existingProduct = productId
    ? products.find((p) => p._id === productId)
    : null;

  // Yup Validation
 



const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .matches(
      /^[A-Za-z\s]+$/,
      "Title can only contain letters and spaces"
    )
    .test(
      "min-letters",
      "Title must contain at least 2 letters",
      (value) => {
        if (!value) return false;
        const letters = value.replace(/[^A-Za-z]/g, ""); // remove non-letters
        return letters.length >= 2;
      }
    ),

  description: Yup.string()
    .required("Description is required")
    .matches(
      /^[A-Za-z\s]+$/,
      "Description can only contain letters and spaces"
    )
    .test(
      "min-letters",
      "Description must contain at least 10 letters",
      (value) => {
        if (!value) return false;
        const letters = value.replace(/[^A-Za-z]/g, "");
        return letters.length >= 10;
      }
    ),

  price: Yup.number()
    .typeError("Price must be a number")
    .required("Price is required")
    .positive("Price must be greater than 0")
    .max(1000000, "Price is too high"),

  image: productId
    ? Yup.mixed<File>() // optional for edit
    : Yup.mixed<File>()
        .required("Image is required")
        .test(
          "fileType",
          "Unsupported file format. Only JPG, PNG, JPEG, or WEBP allowed",
          (value) => {
            if (!value) return false;
            const file = value as File;
            const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
            return allowedTypes.includes(file.type);
          }
        )
        .test(
          "fileSize",
          "Image size must be less than 2MB",
          (value) => {
            if (!value) return false;
            const file = value as File;
            return file.size <= 2 * 1024 * 1024; // 2MB limit
          }
        ),
});



  const formik = useFormik({
    initialValues: {
      title: existingProduct?.title || "",
      description: existingProduct?.description || "",
      price: existingProduct?.price || 0,
      image: "" as any,
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("description", values.description);
        formData.append("price", String(values.price));

        if (values.image instanceof File) {
          formData.append("image", values.image);
        }

        let response: AxiosResponse<Product>;

        if (productId) {
          response = await api.put(`/admin/update/${productId}`, formData, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          });

          setProducts((prev) =>
            prev.map((p) => (p._id === productId ? response.data : p))
          );
        } else {
          response = await api.post("/admin/product", formData, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          });

          setProducts((prev) => [response.data, ...prev]);
        }

        onClose();
        window.location.reload();
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <div className="fixed inset-0 backdrop-blur-sm" />

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Dialog.Panel className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-semibold">
                  {productId ? "Edit Product" : "Add Product"}
                </h2>
                <button onClick={onClose}>
                  <XMarkIcon className="h-6" />
                </button>
              </div>

              {/* ---- FORM ---- */}
              <form onSubmit={formik.handleSubmit} className="space-y-6">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formik.values.title}
                    onChange={formik.handleChange}
                    className="mt-1 w-full border rounded-lg px-3 py-2"
                  />
                  {formik.touched.title && formik.errors.title && (
                    <p className="text-red-500 text-sm">
                      {formik.errors.title}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    className="mt-1 w-full border rounded-lg px-3 py-2"
                  />
                  {formik.touched.description &&
                    formik.errors.description && (
                      <p className="text-red-500 text-sm">
                        {formik.errors.description}
                      </p>
                    )}
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium">
                    Price
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formik.values.price}
                    onChange={formik.handleChange}
                    className="mt-1 w-full border rounded-lg px-3 py-2"
                  />
                  {formik.touched.price && formik.errors.price && (
                    <p className="text-red-500 text-sm">
                      {formik.errors.price}
                    </p>
                  )}
                </div>

                {/* Image */}
                <div>
                  <label className="block text-sm font-medium">
                    Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      formik.setFieldValue("image", e.target.files?.[0])
                    }
                    className="mt-1 w-full border rounded-lg px-3 py-2"
                  />
                  {formik.touched.image && formik.errors.image && (
                    <p className="text-red-500 text-sm">
                      {formik.errors.image as string}
                    </p>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2 border rounded-lg"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-2 rounded-lg bg-indigo-600 text-white"
                  >
                    {loading
                      ? "Processing..."
                      : productId
                      ? "Update"
                      : "Add"}
                  </button>
                </div>
              </form>
            </Dialog.Panel>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
