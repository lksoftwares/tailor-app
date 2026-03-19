import React, { useState, useEffect, useRef } from "react";
import { Sidebar } from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { useGetAllCustomersQuery, useGetAllOrdersQuery, useGetAllCustomersWithImagesQuery, useGetAllOrdersWithImagesQuery } from "../App/AllApis";
import { Users, ShoppingBag } from "lucide-react";
import config from "../../config";
import moment from "moment";
import check_token from "../utils/check_token";


function Dashboard() {

 

  const [activeTab, setActiveTab] = useState("");
  const navigate = useNavigate();

  // const { data: customers, isLoading: custLoading } = useGetAllCustomersQuery();
  const { data: customers, isLoading: custLoading } = useGetAllCustomersWithImagesQuery();
  // const { data: orders, isLoading: orderLoading } = useGetAllOrdersQuery();
  const { data: orders, isLoading: orderLoading } = useGetAllOrdersWithImagesQuery();

  console.log('custoemr:', customers)
  console.log('orders:', orders)

  const customerCount = customers?.length || 0;
  const orderCount = orders?.length || 0; 

  const upcomingDeliveries = (orders || []).filter(order => {
  if (!order.deliveryDate) return false;

  const today = moment();
  const delivery = moment(order.deliveryDate);

  const diff = delivery.diff(today, "days");

  return diff >= 0 && diff <= config.upcoming_days;
});

const scrollRef = useRef(null);

  useEffect(() => {
  
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    let scrollAmount = 0;
    const maxScroll = container.scrollWidth - container.clientWidth;

    const interval = setInterval(() => {
      if (scrollAmount >= maxScroll) {
        scrollAmount = 0; 
      } else {
        scrollAmount += 1; 
      }
      container.scrollLeft = scrollAmount;
    }, 40); 

    return () => clearInterval(interval);
  
  }, [upcomingDeliveries]);


     return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="p-6 md:ml-64">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h1>
          <p className="text-gray-500 text-sm">
            Overview of your business
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

          {/* Orders Card */}
          <div
            onClick={() => navigate("/Orders")}
            className="group cursor-pointer bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                <ShoppingBag size={22} />
              </div>
              <span className="text-xs text-gray-400 group-hover:text-blue-500">
                View →
              </span>
            </div>

            <div className="mt-4">
              <h2 className="text-gray-500 text-sm">Total Orders</h2>
              <p className="text-3xl font-bold text-gray-800 mt-1">
                {orderLoading ? "..." : orderCount}
              </p>
            </div>

            <div className="mt-4 h-1 w-full bg-blue-100 rounded-full">
              <div className="h-1 bg-blue-500 rounded-full w-3/4"></div>
            </div>
          </div>

          {/* Customers Card */}
          <div
            onClick={() => navigate("/Customers")}
            className="group cursor-pointer bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-green-100 text-green-600">
                <Users size={22} />
              </div>
              <span className="text-xs text-gray-400 group-hover:text-green-500">
                View →
              </span>
            </div>

            <div className="mt-4">
              <h2 className="text-gray-500 text-sm">Total Customers</h2>
              <p className="text-3xl font-bold text-gray-800 mt-1">
                {custLoading ? "..." : customerCount}
              </p>
            </div>

            <div className="mt-4 h-1 w-full bg-green-100 rounded-full">
              <div className="h-1 bg-green-500 rounded-full w-2/3"></div>
            </div>
          </div>

        </div>

        <div className="mt-10">
  <h2 className="text-xl font-semibold text-gray-800 mb-4">
    Upcoming Deliveries ({config.upcoming_days} days)
  </h2>

  {upcomingDeliveries.length === 0 ? (
    <p className="text-gray-500">No upcoming deliveries</p>
  ) : (
    <div
      ref={scrollRef}
      className="flex gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide w-full"
    >
      {upcomingDeliveries.map((order) => {
        const image =
          order.images?.length
            ? config.baseUrl + order.images[0].imageUrl
            : config.default_img;

        return (
          <div
            key={order.id}
            className="min-w-[280px] bg-white rounded-xl shadow-md p-4 space-y-3 flex-shrink-0"
          >
            <div className="flex items-center gap-3">
              <span className="font-semibold text-gray-700 w-28">Image:</span>
              <img
                src={image}
                alt="order"
                className="w-14 h-14 rounded-lg object-cover"
              />
            </div>

            <div className="flex">
              <span className="font-semibold text-gray-700 w-28">Customer:</span>
              <span>{order.customer?.name || "-"}</span>
            </div>

            <div className="flex">
              <span className="font-semibold text-gray-700 w-28">Phone:</span>
              <span>{order.customer?.phoneNo || "-"}</span>
            </div>

            <div className="flex">
              <span className="font-semibold text-gray-700 w-28">Order No:</span>
              <span>{order.orderNo}</span>
            </div>

            <div className="flex">
              <span className="font-semibold text-gray-700 w-28">Delivery:</span>
              <span>{moment(order.deliveryDate).format("DD-MM-YYYY")}</span>
            </div>
          </div>
        );
      })}
    </div>
  )}
</div>
      </div>
    </div>
  );
  }
 
export default Dashboard;
