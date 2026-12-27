
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BrowseDonations from "./pages/BrowseDonations";
import DonationDetails from "./pages/DonationDetails";
import CreateDonation from "./pages/CreateDonation";
import MyDonations from "./pages/MyDonations";
import MyRequests from "./pages/MyRequests";
import Blog from "./pages/Blog";
import AlternativeUses from "./pages/AlternativeUses";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/donations" element={<BrowseDonations />} />
          <Route path="/donations/:id" element={<DonationDetails />} />
          <Route path="/create-donation" element={<CreateDonation />} />
          <Route path="/my-donations" element={<MyDonations />} />
          <Route path="/my-requests" element={<MyRequests />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/alternative-uses" element={<AlternativeUses />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
