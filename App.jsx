import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import Landing from "./pages/Landing";
import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";
import Tutor from "./pages/Tutor";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";

/* -------- DASHBOARD LAYOUT -------- */
function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">{children}</div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Routes>
        {/* -------- PUBLIC PAGES -------- */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Landing />
              <Footer />
            </>
          }
        />

        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
              <Footer />
            </>
          }
        />

        {/* -------- DASHBOARD PAGES -------- */}
        <Route
          path="/dashboard"
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          }
        />

        <Route
          path="/leaderboard"
          element={
            <DashboardLayout>
              <Leaderboard />
            </DashboardLayout>
          }
        />

        <Route
          path="/tutor"
          element={
            <DashboardLayout>
              <Tutor />
            </DashboardLayout>
          }
        />

        <Route
          path="/profile"
          element={
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          }
        />

        <Route
          path="/settings"
          element={
            <DashboardLayout>
              <Settings />
            </DashboardLayout>
          }
        />

        <Route
          path="/notifications"
          element={
            <DashboardLayout>
              <Notifications />
            </DashboardLayout>
          }
        />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
