import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Components/Home";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Dashboard from "./Components/Dashboard";

/* USER MODULES */
import Library from "./Components/Library";
import LibraryForm from "./Components/LibraryForm";
import PetCare from "./Components/PetCare";
import FarmMonitor from "./Components/FarmMonitor";
import Fitness from "./Components/Fitness";
import Education from "./Components/Education";

import Logout from "./Components/Logout";
import MainLayout from "./Components/MainLayout";

/* ADMIN MODULES */
import Admin from "./Components/Admin";
import AdminLogin from "./Components/AdminLogin";
import LibraryAdmin from "./Components/LibraryAdmin";
import PetAdmin from "./Components/PetAdmin";
import FarmAdmin from "./Components/FarmAdmin";
import FitnessAdmin from "./Components/FitnessAdmin";
import EducationAdmin from "./Components/EducationAdmin";

function App() {

  return (
    <Routes>

      {/* MAIN LAYOUT */}
      <Route element={<MainLayout />}>

        <Route path="/" element={<Home />} />

        <Route path="/home" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

      </Route>

      {/* USER MODULES */}

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/library"
        element={<Library />}
      />

      <Route
        path="/library-form"
        element={<LibraryForm />}
      />

      <Route
        path="/petcare"
        element={<PetCare />}
      />

      <Route
        path="/farm"
        element={<FarmMonitor />}
      />

      <Route
        path="/fitness"
        element={<Fitness />}
      />

      <Route
        path="/education"
        element={<Education />}
      />

      <Route
        path="/logout"
        element={<Logout />}
      />

      {/* ADMIN MODULES */}
<Route
  path="/admin-login"
  element={<AdminLogin />}
/>
      <Route
        path="/admin"
        element={<Admin />}
      />

      <Route
  path="/admin/library"
  element={<LibraryAdmin />}
/>

      <Route
        path="/admin/pet"
        element={<PetAdmin />}
      />

      <Route
        path="/admin/farm"
        element={<FarmAdmin />}
      />

      <Route
        path="/admin/fitness"
        element={<FitnessAdmin />}
      />

      <Route
        path="/admin/education"
        element={<EducationAdmin />}
      />

    </Routes>
  );
}

export default App;