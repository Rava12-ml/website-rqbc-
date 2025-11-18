import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Programs from './components/Programs';
import DonationSection from './components/DonationSection';
import Activities from './components/Activities';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AdmissionModal from './components/AdmissionModal';
import DonationModal from './components/DonationModal';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

function PublicApp() {
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);
  const [showDonationModal, setShowDonationModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#FAFBF9]">
      <Header onDonateClick={() => setShowDonationModal(true)} />
      <Hero
        onRegisterClick={() => setShowAdmissionModal(true)}
        onDonateClick={() => setShowDonationModal(true)}
      />
      <Programs />
      <DonationSection onDonateClick={() => setShowDonationModal(true)} />
      <Activities />
      <Testimonials />
      <Footer />

      {showAdmissionModal && (
        <AdmissionModal onClose={() => setShowAdmissionModal(false)} />
      )}
      {showDonationModal && (
        <DonationModal onClose={() => setShowDonationModal(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/*" element={<PublicApp />} />
      </Routes>
    </BrowserRouter>
  );
}
