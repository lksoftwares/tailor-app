import React, { useState, useEffect, useRef } from "react";
import { useAddCustomerMutation, useEditCustomerMutation } from "../App/AllApis";
import config from "../../config";
import { slideToast } from "../utils/customToast";
import { FiUpload } from "react-icons/fi";
import { RiResetLeftFill } from "react-icons/ri";
import { MdCancel } from "react-icons/md";
import { FaSave } from "react-icons/fa";

function AddCustomer({ closeModal, customer }) {

  const [form, setForm] = useState({
    name: customer?.name || "",
    phoneNo: customer?.phoneNo || "",
    address: customer?.address || "",
    imageUrl: []
  });

  const [errors, setErrors] = useState({});

  const [removedImages, setRemovedImages] = useState([]);

  const [previewImage, setPreviewImage] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (customer) {
      setForm({
        name: customer.name || "",
        phoneNo: customer.phoneNo || "",
        address: customer.address || "",
        imageUrl: []
      });
    } else {
      setForm({
        name: "",
        phoneNo: "",
        address: "",
        imageUrl: []
      });
    }
  }, [customer]);

  const [existingImages, setExistingImages] = useState([]);
  const fileRef = useRef(null);

  useEffect(() => {
    if (customer) {
      setForm({
        name: customer.name || "",
        phoneNo: customer.phoneNo || "",
        address: customer.address || "",
        imageUrl: [] // keep empty for new uploads
      });
      setExistingImages(customer.images?.map(img => img.imageUrl) || []);
    } else {
      setForm({
        name: "",
        phoneNo: "",
        address: "",
        imageUrl: []
      });
      setExistingImages([]);
    }
  }, [customer]);

  console.log('customer data:', customer)

  const [addCustomer, { isLoading }] = useAddCustomerMutation();
  const [editCustomer] = useEditCustomerMutation();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePreview = (imgSrc) => {
    setPreviewImage(imgSrc);
    setShowPreview(true);
  };

  // const handleImageChange = (e) => {
  //   setForm({ ...form, imageUrl: Array.from(e.target.files) });
  // };

  const handleImageChange = (e) => {
    const newFiles = Array.from(e.target.files);

    setForm((prev) => ({
      ...prev,
      imageUrl: [...prev.imageUrl, ...newFiles] // append
    }));
  };

  const handleRemoveNewImage = (index) => {
    const updated = [...form.imageUrl];
    updated.splice(index, 1);

    setForm((prev) => ({
      ...prev,
      imageUrl: updated
    }));
  };

  const handleRemoveExistingImage = (imgUrl) => {
    setExistingImages(existingImages.filter(img => img !== imgUrl));
    setRemovedImages([...removedImages, imgUrl]);
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^\d{10}$/.test(form.phoneNo)) {
      newErrors.phoneNo = "Phone must be exactly 10 digits";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    try {

      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("phoneNo", form.phoneNo);
      formData.append("address", form.address);

      form.imageUrl.forEach((img) => {
        formData.append("imageUrl", img);
      });

      let response;

      if (customer) {
        formData.append("removedImages", removedImages);
        response = await editCustomer({
          id: customer.customerId,
          data: formData
        }).unwrap();

        console.log('add customer data frontend', response)
      } else {
        response = await addCustomer(formData).unwrap();
      }

      if (response) {
        slideToast(response?.message, "success");

        const newCustomerData = response.data || response;
        closeModal(newCustomerData);
      }
    }
    catch (err) {
      console.log('add customer error: ', err)
      slideToast(err?.data?.messagee, "error");

    }
  };

  const handleCancel = () => {

    setForm({
      name: "",
      phoneNo: "",
      address: "",
      imageUrl: []
    });
    setErrors({});

    if (closeModal) {
      closeModal();
    }
  };
  const handleNew = () => {
    setForm({
      name: "",
      phoneNo: "",
      address: "",
      imageUrl: []
    });
    setErrors({});
  };

  return (
    <div className="w-full max-w-xl bg-white border border-gray-200 rounded-2xl shadow-lg p-6 max-h-[80vh] overflow-y-auto">

      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          {customer ? "Edit Customer" : "Add Customer"}
        </h2>

      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="text-sm font-medium text-gray-600 block">
            Phone Number
          </label>
          <input
            type="tel"
            name="phoneNo"
            value={form.phoneNo}
            onChange={handleChange}
            placeholder="Enter phone number"
            className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 py-2"
          />
          {errors.phoneNo && (
            <p className="text-red-500 text-sm">{errors.phoneNo}</p>
          )}
        </div>

        {/* Name */}
        <div>
          <label className="text-sm font-medium text-gray-600 block">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 py-2"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Address */}
        <div>
          <label className="text-sm font-medium text-gray-600 block">
            Address
          </label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            rows="1"
            placeholder="Enter address"
            className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 py-2"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600 block">
            Upload Image
          </label>

          <input
            type="file"
            name="imageUrl"
            ref={fileRef}
            multiple
            onChange={handleImageChange}
            className="hidden"
          />

          <div className="flex items-center gap-3 mt-1">
            {/* Upload Button */}
            <button
              type="button"
              onClick={() => fileRef.current && fileRef.current.click()}
              className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg"
            >
              <FiUpload />

            </button>

            {/* All Image Previews */}
            <div className="flex gap-2">
              {/* Existing Images */}
              {existingImages.map((img, index) => (
                <div key={index} className="relative w-16 h-16">
                  <img
                    src={config.baseUrl + img}
                    alt="order"
                    onClick={() => handlePreview(config.baseUrl + img)}
                    className="w-full h-full object-cover rounded-lg cursor-pointer hover:scale-105 transition"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const removedImg = existingImages[index];
                      setRemovedImages((prev) => [...prev, removedImg]);
                      setExistingImages(existingImages.filter((_, i) => i !== index));
                    }}
                    className="absolute top-0 right-0 bg-red-500 text-white w-4 h-4 flex items-center justify-center rounded-full text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}

              {/* New Images */}
              {form.imageUrl &&
                form.imageUrl.length > 0 &&
                form.imageUrl.map((file, index) => (
                  <div key={index} className="relative w-16 h-16">
                    <img
                      src={URL.createObjectURL(file)}
                      alt="preview"
                      onClick={() => handlePreview(URL.createObjectURL(file))}
                      className="w-full h-full object-cover rounded-lg cursor-pointer hover:scale-105 transition"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveNewImage(index)}
                      className="absolute top-0 right-0 bg-red-500 text-white w-4 h-4 flex items-center justify-center rounded-full text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={handleNew}
            className="w-full bg-blue-500 text-white py-2.5 rounded-lg flex items-center justify-center"
          >
            <RiResetLeftFill size={20} />
          </button>

          <button
            type="submit"
            className="w-full bg-gray-800 text-white py-2.5 rounded-lg flex items-center justify-center"
          >
            <FaSave size={20} />
          </button>

          <button
            type="button"
            onClick={handleCancel}
            className="w-full bg-gray-300 text-gray-800 py-2.5 rounded-lg flex items-center justify-center"
          >
            <MdCancel size={20} />
          </button>
        </div>
      </form>

      {showPreview && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-white/20 z-50">

          <div className="bg-white rounded-xl shadow-xl w-[90vw] max-w-4xl h-[80vh] p-6 flex flex-col">

            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Image Preview</h3>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ✕
              </button>
            </div>

            {/* Image */}
            <div className="flex-1 flex items-center justify-center overflow-hidden">
              {!previewImage ? (
                <p className="text-gray-500">No image found</p>
              ) : (
                <img
                  src={previewImage}
                  alt="preview"
                  className="h-full max-h-[80vh] object-contain rounded-lg transition-transform duration-300 hover:scale-105 hover:cursor-pointer"
                />
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default AddCustomer;