import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import { Header, Footer, BottomNav, Sidebar } from './components/Layout';
import { Home } from './pages/Home';
import { EmergencyDashboard } from './pages/EmergencyDashboard';
import { RequestHelp } from './pages/RequestHelp';
import { HelpersList } from './pages/HelpersList';
import { WorkerDetails } from './pages/WorkerDetails';
import { RequestStatus } from './pages/RequestStatus';
import { WorkerDashboard } from './pages/WorkerDashboard';
import { IncomingRequests } from './pages/IncomingRequests';
import { MyJobs } from './pages/MyJobs';
import { Earnings } from './pages/Earnings';
import { Contact } from './pages/Contact';
import { About } from './pages/About';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { Profile } from './pages/Profile';
import { Checkout } from './pages/Checkout';
import { Chat } from './pages/Chat';
import { Messages } from './pages/Messages';
import { Maintenance } from './pages/Maintenance';
import { StatusCelebration } from './components/StatusCelebration';

function MainContent() {
  const { systemSettings, user } = useAppContext();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  if (systemSettings.maintenanceMode && user?.role !== 'Admin') {
    return <Maintenance />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-gray-900 pb-20">
      <Header onMenuClick={() => setIsSidebarOpen(true)} />
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/emergency" element={<EmergencyDashboard />} />
          <Route path="/request" element={<RequestHelp />} />
          <Route path="/helpers" element={<HelpersList />} />
          <Route path="/worker/:id" element={<WorkerDetails />} />
          <Route path="/requests" element={<RequestStatus />} />
          <Route path="/worker-dashboard" element={<WorkerDashboard />} />
          <Route path="/incoming-requests" element={<IncomingRequests />} />
          <Route path="/my-jobs" element={<MyJobs />} />
          <Route path="/earnings" element={<Earnings />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin-users" element={<AdminDashboard />} />
          <Route path="/admin-workers" element={<AdminDashboard />} />
          <Route path="/admin-requests" element={<AdminDashboard />} />
          <Route path="/admin-analytics" element={<AdminDashboard />} />
          <Route path="/admin-settings" element={<AdminDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/chat/:userId" element={<Chat />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/checkout/:requestId" element={<Checkout />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <StatusCelebration />
        <MainContent />
      </Router>
    </AppProvider>
  );
}
