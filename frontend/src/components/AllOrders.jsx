import React, { useState, useMemo, useEffect } from "react";
import { useGetAllOrdersWithImagesQuery } from "../App/AllApis";
import moment from "moment";
import { Sidebar } from "../components/Sidebar";
import config from "../../config";
import {
    FaEdit,
    FaEye,
    FaPlus,
    FaSearch,
    FaSave,
    FaArrowLeft,
    FaArrowRight,
} from "react-icons/fa";
import AddOrder from "./AddOrder";
import { MdDelete } from "react-icons/md";
import { IoNewspaperOutline } from "react-icons/io5";

function AllOrders() {

    const [activeTab, setActiveTab] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedImages, setSelectedImages] = useState([]);
    const [editingOrder, setEditingOrder] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);

    const [searchTerm, setSearchTerm] = useState("");
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const { data: ordersData, isLoading, isError } = useGetAllOrdersWithImagesQuery();
    const orders = ordersData || [];

    // Load saved rows per page
    useEffect(() => {
        const saved = localStorage.getItem("APP_PAGINATION_ROWS");
        if (saved) setItemsPerPage(Number(saved));
    }, []);


    // const filteredOrders = useMemo(() => {
    //     const term = searchTerm.toLowerCase();

    //     return orders.filter((order) => {
    //         const orderNoMatch = order.orderNo
    //             ?.toString()
    //             .toLowerCase()
    //             .includes(term);

    //         const customerNameMatch = order.customer?.name
    //             ?.toLowerCase()
    //             .includes(term);

    //         return orderNoMatch || customerNameMatch;
    //     });
    // }, [orders, searchTerm]);

    const filteredOrders = useMemo(() => {
        const term = searchTerm.toLowerCase();

        return orders.filter((order) => {
            const orderNoMatch = order.orderNo
                ?.toString()
                .toLowerCase()
                .includes(term);

            const customerNameMatch = order.customer?.name
                ?.toLowerCase()
                .includes(term);

            const phoneMatch = order.customer?.phoneNo
                ?.toString()
                .toLowerCase()
                .includes(term);

            return orderNoMatch || customerNameMatch || phoneMatch;
        });
    }, [orders, searchTerm]);

    const totalPages = Math.ceil(filteredOrders.length / (itemsPerPage || 1));

    const paginatedOrders = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return filteredOrders.slice(start, start + itemsPerPage);
    }, [filteredOrders, currentPage, itemsPerPage]);

    const handleViewImages = (order) => {
        const images = order.images?.map((img) => img.imageUrl) || [];
        setSelectedImages(images);
        setShowModal(true);
    };

    return (
        <div className="min-h-screen bg-slate-100">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="md:ml-64 px-4 py-10">
                <div className="w-full max-w-6xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
                    {/* Header and Search */}
                    {/* <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="min-w-[180px]">
                            <h2 className="text-2xl font-semibold text-gray-800">Orders</h2>
                            <p className="text-sm text-gray-500 mt-1">List of all orders</p>
                        </div>

                      
                        <div className="flex items-center gap-2 flex-1">
                            <FaSearch className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search order no / customer / phone"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="border border-gray-300 rounded-lg px-4 py-2 w-full max-w-s"
                            />
                        </div>

                      
                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium text-gray-600">Rows:</label>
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
                                className="border border-gray-300 rounded-lg px-4 py-2 w-16"
                            />
                            <button
                                onClick={() => {
                                    localStorage.setItem("APP_PAGINATION_ROWS", itemsPerPage.toString());
                                }}
                                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                            >
                                <FaSave />
                            </button>
                        </div>

                      
                        <button
                            onClick={() => {
                                setEditingOrder(null);
                                setShowAddModal(true);
                            }}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
                        >
                            <FaPlus />
                        </button>
                    </div> */}

                    <div className="mb-6 space-y-4 md:space-y-0 md:flex md:items-center md:gap-4">

                        {/* Header */}
                        <div className="min-w-[180px]">
                            <h2 className="text-2xl font-semibold text-gray-800">Orders</h2>
                            <p className="text-sm text-gray-500 mt-1">List of all orders</p>
                        </div>

                        {/* Search */}
                        <div className="flex items-center gap-2 flex-1">
                            <FaSearch className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search order / customer / phone"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="border border-gray-300 rounded-lg px-4 py-2 w-full"
                            />
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-between gap-3">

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

                            {/* Buttons Group */}
                            <div className="flex items-center gap-2">

                                {/* Save */}
                                <button
                                    onClick={() => {
                                        localStorage.setItem("APP_PAGINATION_ROWS", itemsPerPage.toString());
                                    }}
                                    className="bg-blue-600 text-white p-2.5 rounded-lg shadow hover:bg-blue-700"
                                >
                                    <FaSave size={16} />
                                </button>

                                {/* Add */}
                                <button
                                    onClick={() => {
                                        setEditingOrder(null);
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
                                <div className="max-h-[500px] overflow-y-auto overflow-x-auto  rounded-lg">
                                    <table className="w-full border-separate border-spacing-y-2 border-spacing-x-2 min-w-[1300px]">
                                        <thead className="sticky top-0 bg-gray-100 z-10">
                                            <tr className="bg-gray-100 text-gray-600 text-sm">
                                                <th className="px-4 py-3 sticky left-0 bg-gray-100 z-40">Image</th>
                                                <th className="px-4 py-3 sticky left-[80px] bg-gray-100 z-30">Booking Date</th>
                                                <th className="px-4 py-3 sticky left-[200px] bg-gray-100 z-20">Order No</th>
                                                <th className="px-4 py-3 sticky left-[320px] bg-gray-100 z-10">Customer</th>
                                                <th className="px-4 py-3 sticky left-[440px] bg-gray-100 z-10">Phone</th>
                                                <th className="px-4 py-3">Trial Date</th>
                                                <th className="px-4 py-3">Delivery Date</th>
                                                <th className="px-4 py-3">Remarks</th>
                                                <th className="px-4 py-3">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {paginatedOrders.length === 0 ? (
                                                <tr>
                                                    <td colSpan="9" className="text-center py-6 text-gray-500">
                                                        No orders found
                                                    </td>
                                                </tr>
                                            ) : (
                                                paginatedOrders.map((order) => {
                                                    const images = order.images || [];
                                                    return (
                                                        <tr
                                                            key={order.id}
                                                            className="border-t border-gray-200 hover:bg-gray-50"
                                                        >
                                                            <td className="px-4 py-3 sticky left-0 bg-gray-50 z-30">
                                                                <img
                                                                    src={
                                                                        images?.length
                                                                            ? config.baseUrl + images[0].imageUrl
                                                                            : config.default_img
                                                                    }
                                                                    alt=""
                                                                    className="w-12 h-12 object-cover rounded-lg"
                                                                />
                                                            </td>
                                                            <td className="px-4 py-3 sticky bg-gray-50 left-24 z-20">
                                                                {moment(order.bookingDate).format("DD-MM-YYYY")}
                                                            </td>
                                                            <td className="px-4 py-3 sticky bg-gray-50 left-58 z-10">{order.orderNo}</td>
                                                            {console.log('customer name', order)}
                                                            <td className="px-4 py-3 sticky left-[320px] bg-gray-50 z-10">{order.customer?.name || "-"}</td>
                                                            <td className="px-4 py-3 sticky left-[440px] bg-gray-50 z-10">{order.customer?.phoneNo || "-"}</td>
                                                            <td className="px-4 py-3">
                                                                {moment(order.trialDate).format("DD-MM-YYYY")}

                                                            </td>
                                                            <td className="px-4 py-3">
                                                                {moment(order.deliveryDate).format("DD-MM-YYYY")}
                                                            </td>
                                                            {/* <td className="px-4 py-3">
                                                            {order.deliveredAt && !isNaN(new Date(order.deliveredAt))
                                                                ? new Date(order.deliveredAt).toLocaleDateString()
                                                                : "-"}
                                                        </td> */}
                                                            <td className="px-4 py-3 w-[200px] max-w-[200px] truncate">
                                                                {order.remarks
                                                                    ? order.remarks
                                                                    : "-"}</td>
                                                            {/* <td className="px-4 py-3">{order.status}</td> */}
                                                            <td className="px-4 py-3">
                                                                <div className="flex items-center gap-3">
                                                                    <button
                                                                        onClick={() => handleViewImages(order)}
                                                                        className="text-blue-600 hover:text-blue-800"
                                                                    >
                                                                        <FaEye />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => {
                                                                            setEditingOrder(order);
                                                                            setShowAddModal(true);
                                                                        }}
                                                                        className="text-green-600 hover:text-green-800"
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
                            </div>

                            {/* Mobile Cards */}
                            <div className="block md:hidden space-y-4">
                                {paginatedOrders.length === 0 ? (
                                    <p className="text-center text-gray-500">No orders found</p>
                                ) : (
                                    paginatedOrders.map((order) => {
                                        const images = order.images || [];

                                        return (
                                            <div
                                                key={order.id}
                                                className="bg-white rounded-lg shadow-md p-4 border border-gray-200 space-y-3"
                                            >
                                                {/* Image */}
                                                <div className="flex items-center gap-3">
                                                    <span className="font-semibold text-gray-700 w-28">Image:</span>
                                                    <img
                                                        src={
                                                            images.length
                                                                ? config.baseUrl + images[0].imageUrl
                                                                : config.default_img
                                                        }
                                                        alt="order"
                                                        className="w-16 h-16 rounded-lg object-cover"
                                                    />
                                                </div>

                                                {/* Order No */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-28">Order No:</span>
                                                    <span>{order.orderNo}</span>
                                                </div>

                                                {/* Booking Date */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-28">Booking:</span>
                                                    <span>
                                                        {moment(order.bookingDate).format("DD-MM-YYYY")}
                                                    </span>
                                                </div>

                                                {/* Customer */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-28">Customer:</span>
                                                    <span>{order.customer?.name || "-"}</span>
                                                </div>

                                                {/* Phone */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-28">Phone:</span>
                                                    <span>{order.customer?.phoneNo || "-"}</span>
                                                </div>

                                                {/* Trial Date */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-28">Trial:</span>
                                                    <span>
                                                        {moment(order.trialDate).format("DD-MM-YYYY")}
                                                    </span>
                                                </div>

                                                {/* Delivery Date */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-28">Delivery:</span>
                                                    <span>
                                                        {moment(order.deliveryDate).format("DD-MM-YYYY")}
                                                    </span>
                                                </div>

                                                {/* Remarks */}
                                                <div className="flex">
                                                    <span className="font-semibold text-gray-700 w-28">Remarks:</span>
                                                    <span className="break-words">
                                                        {order.remarks || "-"}
                                                    </span>
                                                </div>

                                                {/* Actions */}
                                                <div className="flex justify-end gap-4 pt-2 border-t">
                                                    <button
                                                        onClick={() => handleViewImages(order)}
                                                        className="text-blue-600"
                                                    >
                                                        <FaEye size={18} />
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setEditingOrder(order);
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

                            {/* Pagination */}
                            <div className="flex justify-center items-center gap-2 mt-6">
                                <button
                                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                    className="px-3 py-1 border rounded-md bg-white hover:bg-gray-100"
                                >
                                    <FaArrowLeft />
                                </button>

                                {Array.from({ length: totalPages || 0 }).map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentPage(index + 1)}
                                        className={`px-3 py-1 border rounded-md ${currentPage === index + 1
                                            ? "bg-blue-600 text-white"
                                            : "bg-white hover:bg-gray-100"
                                            }`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}

                                <button
                                    onClick={() =>
                                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                                    }
                                    className="px-3 py-1 border rounded-md bg-white hover:bg-gray-100"
                                >
                                    <FaArrowRight />
                                </button>
                            </div>
                        </>
                    )}

                    {/* Modals */}
                    {showModal && (
                        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-white/20 z-50">
                            <div className="bg-white rounded-xl shadow-xl w-[1000px] max-h-[180vh] overflow-y-auto p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-semibold">Order Images</h3>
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
                                                alt="order"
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
                                <AddOrder
                                    closeModal={() => {
                                        setShowAddModal(false);
                                        setEditingOrder(null);
                                    }}
                                    order={editingOrder}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AllOrders;