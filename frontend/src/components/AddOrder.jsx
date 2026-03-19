import React, { useState, useRef, useEffect } from "react";
import moment from "moment";
import Select from "react-select";
import { useGetAllCustomersQuery, useAddOrderMutation, useEditOrderMutation } from "../App/AllApis";
import config from "../../config";
import { FaPlus, FaSave } from "react-icons/fa";
import AddCustomer from "./AddCustomer";
import { slideToast } from "../utils/customToast";
import { FiUpload } from "react-icons/fi";
import { RiResetLeftFill } from "react-icons/ri";
import { MdCancel } from "react-icons/md";

function AddOrder({ closeModal, order }) {

  const today = moment().format("YYYY-MM-DD");
  const [existingImages, setExistingImages] = useState([]);
  const [removedImages, setRemovedImages] = useState([]);

  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);

  const [localCustomers, setLocalCustomers] = useState([]);

 const [previewImage, setPreviewImage] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const [addOrder] = useAddOrderMutation();
  const [editOrder] = useEditOrderMutation();

  const [form, setForm] = useState({
    entryDate: today,
    orderNo: "",
    customer: "",
    trialDate: moment(today).add(config.trial_date, "days").format("YYYY-MM-DD"),
    deliveryDate: moment(today)
      .add(config.trial_date + config.delivery_date, "days")
      .format("YYYY-MM-DD"),
    imageUrl: null,
    remarks: "",
  });


  useEffect(() => {
    if (order) {
      const entry = order.entryDate
        ? moment(order.entryDate).format("YYYY-MM-DD")
        : today;

      const trial = order.trialDate
        ? moment(order.trialDate).format("YYYY-MM-DD")
        : moment(entry).add(config.trial_date, "days").format("YYYY-MM-DD");

      const delivery = order.deliveryDate
        ? moment(order.deliveryDate).format("YYYY-MM-DD")
        : moment(trial).add(config.delivery_date, "days").format("YYYY-MM-DD");

      setForm({
        entryDate: entry,
        orderNo: order.orderNo || "",
        customer: order.customerId || order.customer || "",
        trialDate: trial,
        deliveryDate: delivery,
        imageUrl: null,
        remarks: order.remarks || "",
      });

      setExistingImages(order.images?.map(img => img.imageUrl) || []);
    }
  }, [order]);

  const { data: customersData, isLoading } = useGetAllCustomersQuery();

  useEffect(() => {
    if (customersData) {
      setLocalCustomers(customersData);
    }
  }, [customersData]);


  useEffect(() => {

    console.log("Customers list updated, searching for ID:", form.customer);
  }, [localCustomers, form.customer]);

  const fileRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };
  // const handleImageChange = (e) => {
  //   const files = Array.from(e.target.files);
  //   setForm((prev) => ({
  //     ...prev,
  //     imageUrl: files
  //   }));
  // };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setForm((prev) => ({
      ...prev,
      imageUrl: [...(prev.imageUrl || []), ...files] // append
    }));

    e.target.value = null; // important
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const formData = new FormData();

      formData.append(
        "bookingDate",
        moment(form.entryDate).format("YYYY-MM-DD")
      );

      formData.append("orderNo", form.orderNo);
      formData.append("customerId", form.customer);
      formData.append("removedImages", JSON.stringify(removedImages));

      if (form.trialDate) {
        formData.append(
          "trialDate",
          moment(form.trialDate).format("YYYY-MM-DD")
        );
      }

      if (form.deliveryDate) {
        formData.append(
          "deliveryDate",
          moment(form.deliveryDate).format("YYYY-MM-DD")
        );
      }

      formData.append("remarks", form.remarks);

      // if (form.imageUrl) {
      //   formData.append("image", form.imageUrl);
      // }

      if (form.imageUrl && form.imageUrl.length > 0) {
        form.imageUrl.forEach((file) => {
          formData.append("image", file);
        });
      }

      let response;

      if (order) {

        response = await editOrder({
          id: order.id,
          data: formData
        }).unwrap();

      } else {

        response = await addOrder(formData).unwrap();

      }

      if (response) {

        slideToast(response?.message, "success");
        closeModal();
      }

    } catch (err) {
      console.log("order error:", err);
      slideToast(err?.data?.message, "error");

    }
  };

  const handleRemoveNewImage = (index) => {
    const updated = [...form.imageUrl];
    updated.splice(index, 1);

    setForm((prev) => ({
      ...prev,
      imageUrl: updated
    }));
  };

  
  const handlePreview = (imgSrc) => {
    setPreviewImage(imgSrc);
    setShowPreview(true);
  };

  // const handleCancel = () => {
  //   setForm({
  //     entryDate: today,
  //     orderNo: "",
  //     customer: "",
  //     trialDate: moment(today).add(config.trial_date, "days").format("YYYY-MM-DD"),
  //     deliveryDate: moment(today).add(config.delivery_date, "days").format("YYYY-MM-DD"),
  //     imageUrl: null,
  //     remarks: "",
  //   });

  //   if (fileRef.current) fileRef.current.value = "";

  //   if (closeModal) closeModal();
  // };

  const handleCancel = () => {
    const trial = moment(today).add(config.trial_date, "days").format("YYYY-MM-DD");
    const delivery = moment(trial).add(config.delivery_date, "days").format("YYYY-MM-DD");

    setForm({
      entryDate: today,
      orderNo: "",
      customer: "",
      trialDate: trial,
      deliveryDate: delivery,
      imageUrl: [],
      remarks: "",
    });

    if (fileRef.current) fileRef.current.value = "";

    if (closeModal) closeModal();
  };

  const handleNew = () => {
    const trial = moment(today).add(config.trial_date, "days").format("YYYY-MM-DD");
    const delivery = moment(trial).add(config.delivery_date, "days").format("YYYY-MM-DD");

    setForm({
      entryDate: today,
      orderNo: "",
      customer: "",
      trialDate: trial,
      deliveryDate: delivery,
      imageUrl: [],
      remarks: "",
    });

    if (fileRef.current) fileRef.current.value = "";
  };

  // const handleNew = () => {
  //   setForm({
  //     entryDate: today,
  //     orderNo: "",
  //     customer: "",
  //     trialDate: moment(today).add(config.trial_date, "days").format("YYYY-MM-DD"),
  //     deliveryDate: moment(today).add(config.delivery_date, "days").format("YYYY-MM-DD"),
  //     imageUrl: null,
  //     remarks: "",
  //   });

  //   if (fileRef.current) fileRef.current.value = "";
  // };

  // const customerOptions =
  //   customersData?.map((customer) => ({
  //     value: customer.customerId,
  //     label: `${customer.name}`,
  //   })) || [];

  const customerOptions = localCustomers.map((customer) => ({
    value: String(customer.customerId || customer.id),
    label: customer.name,
  }));


  return (

    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 px-2">

      <div className="w-full max-w-xl bg-white border border-gray-200 rounded-2xl shadow-lg p-6 max-h-[90vh] overflow-y-auto">

        <div className="text-center mb-6 relative">
          <h2 className="text-2xl font-semibold text-gray-800">
            {order ? "Edit Order" : "Add Order"}
          </h2>

          <button
            onClick={closeModal}
            className="absolute right-0 top-0 text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="text-sm font-medium text-gray-600 block">
                Entry Date
              </label>

              <input
                type="date"
                name="entryDate"
                value={form.entryDate}
                onChange={handleChange}
                className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 py-2.5"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 block">
                Order No.
              </label>

              <input
                type="text"
                name="orderNo"
                value={form.orderNo}
                onChange={handleChange}
                placeholder="Enter order number"
                className="w-full border border-gray-300 bg-gray-50 rounded-lg px-2 py-2"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-600 block">
                Customer
              </label>

              <div className="flex items-center gap-2">
                <div className="flex-1">
                  {console.log("Current Form Customer:", form.customer)}
                  {console.log("Available Options:", customerOptions)}
                  <Select
                    options={customerOptions}
                    value={customerOptions.find(
                      (opt) => String(opt.value) === String(form.customer)
                    )}
                    onChange={(selected) =>
                      setForm({
                        ...form,
                        customer: selected ? selected.value : "",
                      })
                    }
                    placeholder={
                      isLoading ? "Loading customers..." : "Select customer"
                    }
                    isClearable
                    className="text-sm"
                  />
                </div>

                <button type="button"
                  onClick={() => setShowAddCustomerModal(true)}
                  className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg shadow"
                >
                  <FaPlus />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="text-sm font-medium text-gray-600 block">
                Date of Trial
              </label>

              <input
                type="date"
                name="trialDate"
                value={form.trialDate}
                onChange={handleChange}
                className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 block">
                Date of Delivery
              </label>

              <input
                type="date"
                name="deliveryDate"
                value={form.deliveryDate}
                onChange={handleChange}
                className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 py-2"
              />
            </div>

          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 block">
              Remarks
            </label>

            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              rows="3"
              className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 "
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600 block">
              Upload Image
            </label>

            {/* {existingImage && !form.imageUrl && (
              <div className="mt-3 relative w-32">
                <img
                  src={config.baseUrl + existingImage}
                  alt="order"
                  className="w-32 h-24 object-cover rounded-lg"
                />

                <button
                  type="button"
                  onClick={() => setExistingImage("")}
                  className="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm"
                >
                  ×
                </button>
              </div>
            )} */}

            <input
              type="file"
              name="imageUrl"
              ref={fileRef}
              multiple
              onChange={handleImageChange}
              className="w-full border border-gray-300 bg-gray-50 rounded-lg px-4 py-1 hidden"
            />

            <div className="flex items-center gap-3 mt-2">
              {/* Upload Button */}
              <button
                type="button"
                onClick={() => fileRef.current && fileRef.current.click()}
                className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg"
              >
                <FiUpload />
              </button>

              {/* Existing Images */}
              <div className="flex gap-2">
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
              </div>

              {/* New Image Previews */}
              <div className="flex gap-2">
                {form.imageUrl && form.imageUrl.length > 0 && form.imageUrl.map((file, index) => (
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

        {showAddCustomerModal && (
          <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-white/20 z-50">
            <div className="relative w-full max-w-2xl">

              <button
                onClick={() => setShowAddCustomerModal(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 text-xl z-10"
              >
                ✕
              </button>

              <AddCustomer
                closeModal={(newCustomer) => {
                  setShowAddCustomerModal(false);

                  if (newCustomer) {
                    console.log("New Customer Received:", newCustomer);


                    const newId = String(newCustomer.customer.customerId || newCustomer.customer.id || "");

                    if (newId) {

                      setLocalCustomers((prev) => [...prev, newCustomer]);

                      setForm((prevForm) => ({
                        ...prevForm,
                        customer: newId,
                      }));


                    }
                  }
                }}
              />
            </div>
          </div>
        )}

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
    </div>
  );
}

export default AddOrder;