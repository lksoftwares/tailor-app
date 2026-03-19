import React, { useState, useMemo, useEffect } from "react";
import { useGetAllCustomersWithImagesQuery } from "../App/AllApis";
import { Sidebar } from "../components/Sidebar";
import config from "../../config";
import { FaEdit, FaEye, FaPlus, FaSearch, FaSave, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import AddCustomer from "./AddCustomer";
import { MdDelete } from "react-icons/md";
import { IoNewspaperOutline } from "react-icons/io5";

function AllCustomers() {

    const [activeTab, setActiveTab] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedImages, setSelectedImages] = useState([]);
    const [editingCustomer, setEditingCustomer] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);

    const [searchTerm, setSearchTerm] = useState("");

    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const { data: customersData, isLoading, isError } = useGetAllCustomersWithImagesQuery();
    const customers = customersData || [];

    const handleViewImages = (customer) => {
        const images =
            customer.images
                ?.map(img => img?.imageUrl)
                ?.filter(Boolean) || [];

        setSelectedImages(images);
        setShowModal(true);
    };

    useEffect(() => {
        const saved = localStorage.getItem("APP_PAGINATION_ROWS");
        if (saved) {
            setItemsPerPage(Number(saved));
        }
    }, []);

    const filteredCustomers = useMemo(() => {
        return customers.filter(c => {
            const term = searchTerm.toLowerCase();
            return c.name.toLowerCase().includes(term) || c.phoneNo.toLowerCase().includes(term);
        });
    }, [customers, searchTerm]);

    const totalPages = Math.ceil(
        filteredCustomers.length / (itemsPerPage || 1)
    );

    const paginatedCustomers = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return filteredCustomers.slice(start, start + itemsPerPage);
    }, [filteredCustomers, currentPage, itemsPerPage]);

    return (
        <div className="min-h-screen bg-slate-100">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="md:ml-64 px-4 py-10">
                <div className="w-full max-w-6xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-lg p-8">

                    {/* <div className="mb-6 flex flex-col md:flex-row md:items-center gap-4">
                        <div className="min-w-[180px]">
                            <h2 className="text-2xl font-semibold text-gray-800">Customers</h2>
                            <p className="text-sm text-gray-500 mt-1">List of all customers</p>
                        </div>

                        <div className="flex items-center gap-2 flex-1">
                            <FaSearch className="text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search name or phone"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="border border-gray-300 rounded-lg px-4 py-2 w-full max-w-s"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium text-gray-600">
                                Rows:
                            </label>

                            <input
                                type="number"
                                min="1"
                                inputMode="numeric"
                                value={itemsPerPage}
                                onChange={(e) => {
                                    const val = e.target.value;

                                    if (val === "") {
                                        setItemsPerPage("");
                                        return;
                                    }

                                    const num = Number(val);

                                    if (num >= 1) {
                                        setItemsPerPage(num);
                                        setCurrentPage(1);
                                    }
                                }}
                                className="border border-gray-300 px-4 py-2 rounded-lg w-20"
                            />

                            <button
                                onClick={() => {
                                    localStorage.setItem(
                                        "APP_PAGINATION_ROWS",
                                        itemsPerPage.toString()
                                    );
                                }}
                                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                            >
                                <FaSave />
                            </button>
                        </div>
                        <button
                            onClick={() => {
                                setEditingCustomer(null);
                                setShowAddModal(true);
                            }}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
                        >
                            <FaPlus />
                        </button>
                    </div> */}

<div className="mb-6 space-y-4 md:space-y-0 md:flex md:items-center md:gap-4">

  {/* Title */}
  <div className="min-w-[180px]">
    <h2 className="text-2xl font-semibold text-gray-800">Customers</h2>
    <p className="text-sm text-gray-500 mt-1">List of all customers</p>
  </div>

  {/* Search */}
  <div className="flex items-center gap-2 flex-1">
    <FaSearch className="text-gray-500" />
    <input
      type="text"
      placeholder="Search name or phone"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="border border-gray-300 rounded-lg px-4 py-2 w-full"
    />
  </div>

  {/* Controls */}
  <div className="flex items-center justify-between md:justify-start gap-3">

    {/* Rows */}
    <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
      <IoNewspaperOutline size={18} className="text-gray-600" />
      <input
        type="number"
        min="1"
        value={itemsPerPage}
        onChange={(e) => {
          const val = e.target.value;
          if (val === "") return setItemsPerPage("");
          const num = Number(val);
          if (num >= 1) {
            setItemsPerPage(num);
            setCurrentPage(1);
          }
        }}
        className="bg-transparent outline-none w-12 text-center"
      />
    </div>

    {/* Buttons */}
    <div className="flex items-center gap-2">

      {/* Save */}
      <button
        onClick={() => {
          localStorage.setItem(
            "APP_PAGINATION_ROWS",
            itemsPerPage.toString()
          );
        }}
        className="bg-blue-600 text-white p-2.5 rounded-lg shadow hover:bg-blue-700"
      >
        <FaSave size={16} />
      </button>

      {/* Add */}
      <button
        onClick={() => {
          setEditingCustomer(null);
          setShowAddModal(true);
        }}
        className="bg-blue-600 text-white p-2.5 rounded-lg shadow hover:bg-blue-700"
      >
        <FaPlus size={16} />
      </button>

    </div>

  </div>

</div>

                    {!isLoading && !isError && (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100 text-gray-600 text-sm">
                                            <th className="px-4 py-3">Image</th>
                                            <th className="px-4 py-3">Name</th>
                                            <th className="px-4 py-3">Phone</th>
                                            <th className="px-4 py-3">Address</th>
                                            <th className="px-4 py-3">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {paginatedCustomers.length === 0 ? (
                                            <tr>
                                                <td colSpan="5" className="text-center py-6 text-gray-500">
                                                    No customers found
                                                </td>
                                            </tr>
                                        ) : (
                                            paginatedCustomers.map((customer) => {
                                                const images = customer.images || [];
                                                return (
                                                    <tr key={customer.customerId} className="border-t hover:bg-gray-50">
                                                        <td className="px-4 py-3">
                                                            <img
                                                                src={
                                                                    images.length
                                                                        ? config.baseUrl + images[0].imageUrl
                                                                        : config.default_img
                                                                }
                                                                className="w-12 h-12 rounded-lg object-cover"
                                                                alt=""
                                                            />
                                                        </td>
                                                        <td className="px-4 py-3">{customer.name}</td>
                                                        <td className="px-4 py-3">{customer.phoneNo}</td>
                                                        <td className="px-4 py-3">{customer.address || "-"}</td>
                                                        <td className="px-4 py-3">
                                                            <div className="flex gap-3">
                                                                <button className="text-blue-600 hover:text-blue-800" onClick={() => handleViewImages(customer)}>
                                                                    <FaEye />
                                                                </button>
                                                                <button
                                                                    className="text-green-600 hover:text-green-800"
                                                                    onClick={() => {
                                                                        setEditingCustomer(customer);
                                                                        setShowAddModal(true);
                                                                    }}
                                                                >
                                                                    <FaEdit />
                                                                </button>
                                                                <button

                                                                    className="text-red-600 hover:text-red-800"
                                                                >
                                                                    <MdDelete />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="block md:hidden space-y-4">
                                {paginatedCustomers.length === 0 ? (
                                    <p className="text-center text-gray-500">No customers found</p>
                                ) : (
                                    paginatedCustomers.map((customer) => {
                                        const images = customer.images || [];

                                        return (
                                            <div
                                                key={customer.customerId}
                                                className="bg-white rounded-lg shadow-md p-4 border border-gray-200 space-y-3"
                                            >
                                                {/* Image */}
                                                <div className="flex items-center gap-3">
                                                    <span className="font-semibold text-gray-700 w-20">Image:</span>
                                                    <img
                                                        src={
                                                            images.length
                                                                ? config.baseUrl + images[0].imageUrl
                                                                : config.default_img
                                                        }
                                                        alt={customer.name}
                                                        className="w-16 h-16 rounded-lg object-cover"
                                                    />
                                                </div>

                                                {/* Name */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-20">Name:</span>
                                                    <span>{customer.name}</span>
                                                </div>

                                                {/* Phone */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-20">Phone:</span>
                                                    <span>{customer.phoneNo}</span>
                                                </div>

                                                {/* Address */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-20">Address:</span>
                                                    <span>{customer.address || "-"}</span>
                                                </div>

                                                {/* Actions */}
                                                <div className="flex justify-end gap-4 pt-2 border-t">
                                                    <button
                                                        onClick={() => handleViewImages(customer)}
                                                        className="text-blue-600"
                                                    >
                                                        <FaEye size={18} />
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setEditingCustomer(customer);
                                                            setShowAddModal(true);
                                                        }}
                                                        className="text-green-600"
                                                    >
                                                        <FaEdit size={18} />
                                                    </button>

                                                    <button className="text-red-600">
                                                        <MdDelete size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            {/* Pagination (same as yours) */}
                            <div className="flex justify-center items-center gap-2 mt-6">
                                <button
                                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                    className="px-3 py-1 border rounded-md bg-white"
                                >
                                    <FaArrowLeft />
                                </button>

                                {Array.from({ length: totalPages || 0 }).map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentPage(i + 1)}
                                        className={`px-3 py-1 border rounded-md ${currentPage === i + 1 ? "bg-blue-600 text-white" : ""
                                            }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}

                                <button
                                    onClick={() =>
                                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                                    }
                                    className="px-3 py-1 border rounded-md bg-white"
                                >
                                    <FaArrowRight />
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-white/20 z-50">
                    <div className="bg-white rounded-xl shadow-xl w-[1000px] max-h-[180vh] overflow-y-auto p-6">

                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Customer Images</h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        {selectedImages.length === 0 ? (
                            <p className="text-gray-500">No images found</p>
                        ) : (
                            <div className="grid grid-cols-3 gap-4">
                                {selectedImages.map((img, index) => (
                                    <img
                                        key={index}
                                        src={config.baseUrl + img}
                                        alt="customer"
                                        className="w-full h-100 object-cover rounded-lg transition-transform duration-300 hover:scale-105"
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {showAddModal && (
                <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-white/20 z-50">
                    <div className="relative w-full max-w-2xl">

                        <button
                            onClick={() => setShowAddModal(false)}
                            className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 text-xl z-10"
                        >
                            ✕
                        </button>

                        <AddCustomer
                            closeModal={() => {
                                setShowAddModal(false);
                                setEditingCustomer(null);
                            }}
                            customer={editingCustomer}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

export default AllCustomers;