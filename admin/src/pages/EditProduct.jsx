import React, { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { getProducts, updateProduct } from "../redux/actions/products";
import { getCategory } from "../redux/actions/category";
import { uploadImageToCloudinary } from "../utility/uploadImage";
import { toast } from "react-toastify";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  /* ================= REDUX ================= */
  const products =
    useSelector((state) => state?.products?.products?.products) || [];
  const categories = useSelector((state) => state?.category || []);

  const product = products.find((p) => p._id === id);

  /* ================= STATE ================= */
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    discount: "",
    stocks: "",
    category: "",
    description: "",
    frontImg: "",
  });

  /* ================= IMAGE PREVIEW ================= */
  const [preview, setPreview] = useState({
    frontImg: "",
  });

  const [uploading, setUploading] = useState(false);

  /* ================= FETCH ================= */
  useEffect(() => {
    dispatch(getProducts());
    dispatch(getCategory());
  }, [dispatch]);

  /* ================= PREFILL ================= */
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        price: product.price || "",
        discount: product.discount || "",
        stocks: product.stocks || "",
        category: product.category?._id || "",
        description: product.description || "",
        frontImg: product.frontImg || "",
      });

      setPreview({
        frontImg: product.frontImg || "",
      });
    }
  }, [product]);

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImage = async (e) => {
    const { name, files } = e.target;
    const file = files?.[0];
    if (!file) return;

    setPreview({ frontImg: URL.createObjectURL(file) });

    setUploading(true);
    const imageUrl = await uploadImageToCloudinary(file);
    setUploading(false);

    if (!imageUrl) return;

    setFormData((prev) => ({
      ...prev,
      [name]: imageUrl,
    }));
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(updateProduct(id, formData));
      toast.success("Product Updated Successfully ✅");
      setTimeout(() => navigate("/products"), 2000);
    } catch {
      toast.error("Product Updation Failed ❌");
    }
  };

  return (
    <div className="min-h-screen  flex justify-center items-center px-4">
      <div className="w-full max-w-3xl bg-black/80 border border-purple-600/40 rounded-2xl p-6 backdrop-blur-xl">
        <h2 className="text-xl font-bold text-purple-400 text-center mb-6">
          ✨ Update Product
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <Input
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <Input
            label="Price"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
          />
          <Input
            label="Discount (%)"
            name="discount"
            type="number"
            value={formData.discount}
            onChange={handleChange}
          />
          <Input
            label="Stock"
            name="stocks"
            type="number"
            value={formData.stocks}
            onChange={handleChange}
          />

          {/* CATEGORY */}
          <div className="md:col-span-2">
            <label className="text-xs text-purple-300">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* DESCRIPTION */}
          <div className="md:col-span-2">
            <label className="text-xs text-purple-300">Description</label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className="input resize-none"
            />
          </div>

          {/* IMAGE */}
          <div className="md:col-span-2">
            <ImageUpload
              label="Product Image"
              name="frontImg"
              preview={preview.frontImg}
              uploading={uploading}
              onChange={handleImage}
            />
          </div>

          {/* ACTIONS */}
          <div className="md:col-span-2 flex justify-end gap-4 mt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn-outline"
            >
              Cancel
            </button>
            <button type="submit" disabled={uploading} className="btn-primary">
              {uploading ? "Uploading..." : "Update Product"}
            </button>
          </div>
        </form>
      </div>

      {/* STYLES */}
      <style jsx>{`
        .input {
          width: 100%;
          margin-top: 0.25rem;
          padding: 0.55rem 0.75rem;
          background: linear-gradient(135deg, #000, #1a0033);
          border: 1px solid #7c3aed;
          border-radius: 0.75rem;
          color: white;
        }
        .btn-primary {
          background: linear-gradient(135deg, #7f00ff, #c084fc, #ffffff);
          color: black;
          padding: 0.45rem 1.25rem;
          border-radius: 9999px;
          font-weight: 600;
        }
        .btn-outline {
          border: 1px solid #a855f7;
          color: #c084fc;
          padding: 0.45rem 1.25rem;
          border-radius: 9999px;
        }
      `}</style>
    </div>
  );
};

/* ================= COMPONENTS ================= */

const Input = ({ label, ...props }) => (
  <div>
    <label className="text-xs text-purple-300">{label}</label>
    <input {...props} className="input" />
  </div>
);

const ImageUpload = ({ label, name, preview, uploading, onChange }) => (
  <div>
    <label className="text-xs text-purple-300 block mb-1">{label}</label>
    <label
      htmlFor={name}
      className="h-40 rounded-xl border border-dashed border-purple-600/50
      flex items-center justify-center cursor-pointer bg-black/40"
    >
      {preview ? (
        <img
          src={preview}
          alt={label}
          className="w-full h-full object-cover rounded-xl"
        />
      ) : uploading ? (
        <span className="text-purple-400 text-sm">Uploading...</span>
      ) : (
        <Upload className="text-purple-400" />
      )}
    </label>
    <input
      type="file"
      id={name}
      name={name}
      accept="image/*"
      onChange={onChange}
      className="hidden"
    />
  </div>
);

export default EditProduct;
