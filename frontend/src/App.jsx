import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./components/Login";
import AddCustomer from "./components/AddCustomer";
import AddOrder from "./components/AddOrder";
import Dashboard from "./components/Dashboard";
import AllCustomers from "./components/AllCustomers";
import AllOrders from "./components/AllOrders";
import ProtectedLayout from "./utils/ProtectedLayout";
import Home from "./components/Home";

function App() {
  return (
    <>
     <Toaster reverseOrder={false} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />

        <Route element={<ProtectedLayout/>}>
            <Route path="/addCustomer" element={<AddCustomer />} />
            <Route path="/customers" element={<AllCustomers />} />
            <Route path="/addOrder" element={<AddOrder />} />
            <Route path="/dashboard" element={<Dashboard />} /> 
            <Route path="/orders" element={<AllOrders />} />
         </Route>
      </Routes>
    </>
  );
}

export default App;