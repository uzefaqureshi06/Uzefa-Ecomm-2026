"use client";
import React, { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getCategory } from "../redux/actions/category";
import { uploadImageToCloudinary } from "../utility/uploadImage";
import { toast } from "react-toastify";
import { createProducts } from "../redux/actions/products";
import { useNavigate } from "react-router-dom";

const AddProductForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    stocks: "",
    price: "",
    discount: "",
    category: "",
    frontImg: "",
    backImg: "",
  });

  const [preview, setPreview] = useState({
    frontImg: null,
    backImg: null,
  });

  const [uploading, setUploading] = useState(false);

  const categories = useSelector((state) => state.category || []);

  useEffect(() => {
    dispatch(getCategory());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (file, name) => {
    if (!file) return;

    setPreview((prev) => ({
      ...prev,
      [name]: URL.createObjectURL(file),
    }));

    setUploading(true);
    const imageUrl = await uploadImageToCloudinary(file);
    setUploading(false);

    if (!imageUrl) return;

    setFormData((prev) => ({
      ...prev,
      [name]: imageUrl,
    }));
  };

  const handleImageChange = (e) => {
    const { name, files } = e.target;
    handleImageUpload(files[0], name);
  };

  const handleDrop = (e, name) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleImageUpload(file, name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.frontImg || !formData.backImg) {
      toast.error("Please upload both images");
      return;
    }

    try {
      dispatch(createProducts(formData));
      toast.success("Product Added Successfully ✅");
      setTimeout(() => navigate("/products"), 3000);
    } catch (error) {
      toast.error("Product Adding Failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-3xl bg-zinc-900/80 backdrop-blur-xl border border-purple-500/30 rounded-3xl shadow-[0_0_30px_rgba(168,85,247,0.3)] p-8">

        <h2 className="text-2xl font-bold text-purple-400 text-center mb-8 tracking-wide">
          ✨ Add New Product
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >

          <Input label="Product Name" name="name" value={formData.name} onChange={handleChange}/>
          <Input label="Price" name="price" type="number" value={formData.price} onChange={handleChange}/>
          <Input label="Discount (%)" name="discount" type="number" value={formData.discount} onChange={handleChange}/>
          <Input label="Stock" name="stocks" type="number" value={formData.stocks} onChange={handleChange}/>

          {/* CATEGORY */}
          <div className="md:col-span-2">
            <label className="text-xs text-gray-400">Category</label>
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
            <label className="text-xs text-gray-400">Description</label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className="input resize-none"
            />
          </div>

          {/* IMAGES */}
          <ImageUpload
            label="Front Image"
            name="frontImg"
            preview={preview.frontImg}
            onChange={handleImageChange}
            onDrop={handleDrop}
          />

          <ImageUpload
            label="Back Image"
            name="backImg"
            preview={preview.backImg}
            onChange={handleImageChange}
            onDrop={handleDrop}
          />

          {/* BUTTONS */}
          <div className="md:col-span-2 flex justify-end gap-4 mt-6">
            <button type="reset" className="btn-outline">
              Cancel
            </button>

            <button type="submit" disabled={uploading} className="btn-primary">
              {uploading ? "Uploading..." : "Add Product"}
            </button>
          </div>

        </form>
      </div>

      <style jsx>{`

        .input {
          width: 100%;
          margin-top: 4px;
          padding: 10px 12px;
          background: #050505;
          border: 1px solid #27272a;
          border-radius: 10px;
          color: white;
          transition: 0.3s;
        }

        .input:focus {
          outline: none;
          border-color: #a855f7;
          box-shadow: 0 0 12px rgba(168,85,247,0.6);
        }

        .btn-primary {
          background: linear-gradient(135deg,#9333ea,#a855f7);
          padding: 8px 22px;
          border-radius: 999px;
          font-weight: 600;
          color: white;
          transition: 0.3s;
        }

        .btn-primary:hover {
          transform: scale(1.05);
          box-shadow: 0 0 14px rgba(168,85,247,0.8);
        }

        .btn-outline {
          border: 1px solid #a855f7;
          color: #a855f7;
          padding: 8px 22px;
          border-radius: 999px;
          transition: 0.3s;
        }

        .btn-outline:hover {
          background: rgba(168,85,247,0.15);
        }

      `}</style>
    </div>
  );
};

const Input = ({ label, ...props }) => (
  <div>
    <label className="text-xs text-gray-400">{label}</label>
    <input {...props} className="input" />
  </div>
);

const ImageUpload = ({ label, name, preview, onChange, onDrop }) => {
  const [dragging, setDragging] = useState(false);

  return (
    <div>
      <label className="text-xs text-gray-400 block mb-1">{label}</label>

      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          setDragging(false);
          onDrop(e, name);
        }}
        className={`h-36 rounded-xl border border-dashed 
        ${dragging ? "border-purple-400 bg-purple-400/10" : "border-purple-500/40"}
        flex items-center justify-center cursor-pointer bg-black/50`}
      >
        {preview ? (
          <img src={preview} className="w-full h-full object-cover rounded-xl"/>
        ) : (
          <div className="flex flex-col items-center gap-2 text-purple-400 text-xs">
            <Upload size={22}/>
            <span>Drag & Drop or Click</span>
          </div>
        )}

        <input
          type="file"
          name={name}
          accept="image/*"
          onChange={onChange}
          className="hidden"
        />
      </label>
    </div>
  );
};

export default AddProductForm;