import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Rooms from './pages/Rooms';
import RoomDetails from './pages/RoomDetails';
import TenantEnquiry from './pages/TenantEnquiry';
import LandlordEnquiry from './pages/LandlordEnquiry';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Routes>
      {/* MAIN WEBSITE */}
      <Route path="/" element={<Home />} />

      {/* ROOMS */}
      <Route path="/rooms" element={<Rooms />} />

      <Route
        path="/rooms/:id"
        element={<RoomDetails />}
      />

      {/* TENANT ENQUIRY */}
      <Route
        path="/rooms/:id/enquire"
        element={<TenantEnquiry />}
      />

      {/* LANDLORD */}
      <Route
        path="/landlord-enquiry"
        element={<LandlordEnquiry />}
      />

      {/* INFORMATION */}
      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />
    </Routes>
  );
}

export default App;