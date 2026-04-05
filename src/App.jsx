import "./App.css";
import LoginPage from "./pages/login";
import RegistrationPage from "./pages/registration";
import Adddapplication from "./pages/Addapplication";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import CalenderPage from "./pages/CalenderPage";
import { Routes, Route } from "react-router-dom";
import Settings from "./pages/settings";
import JobDetails from "./pages/JobDetails";

import { ApplicationProvider } from "./context/ApplicationContext";
import { UserProvider } from "./context/UserContext";
import EditApplications from "./pages/EditApplications";
import PasswordReset from "./pages/PasswordReset";
import { ToastProvider } from "./context/ToastContext";
import { use, useEffect, useState } from "react";

function App() {
  const [theme,setTheme] = useState(()=>{
    return localStorage.getItem("theme") || "dark-theme";
  })
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);


  

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);



  return (
    <ToastProvider>
      <UserProvider>
        <ApplicationProvider>
          <Routes>
            <Route path="/Registration" element={<RegistrationPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/addapplication" element={<Adddapplication />} />
            <Route path="/applications" element={<Applications />} />
            <Route
              path="/editapplications/:id"
              element={<EditApplications />}
            ></Route>
            <Route path="/calender" element={<CalenderPage />}></Route>
            <Route
              path="/settings"
              element={<Settings setTheme={setTheme} />}
            ></Route>
            <Route path="/jobDetails/:id" element={<JobDetails />} />
            <Route path="/passwordReset" element={<PasswordReset />} />
          </Routes>
        </ApplicationProvider>
      </UserProvider>
    </ToastProvider>
  );
}

export default App;
