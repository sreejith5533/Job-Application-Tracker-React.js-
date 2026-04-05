import SettingsHead from "../components/SettingsHead";
import Sidebar from "../components/Sidebar";
import "../assets/styles/settings.css";
import InfoCard from "../components/InfoCard";
import AccountSecurity from "../components/AccountSecurity";
import NotificationInfo from "../components/NotificationInfo";
import Appearence from "../components/Appearence";
import Storage from "../components/Storage";
import { UserContext } from "../context/UserContext";
import { useContext, useEffect, useState } from "react";
import { ToastContext } from "../context/ToastContext";
import { useNavigate } from "react-router-dom";



function Settings({setTheme}) {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);
  const { message, setMessage } = useContext(ToastContext);
  const [editedUser, setEditedUser] = useState({
    name: "",
    email: "",
    password: "",
  });


  useEffect(()=>{
    if(!user){
      setMessage("User is not found please login again");
      setTimeout(()=>{
        navigate("/login")
      },1500)
    }
  },[user])

  const handleSave = () => {
    setUser(editedUser);

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUser = users.map((u) => 
      u.email === user.email ? editedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUser));

    setMessage("Profile updated successfully");
  };

  useEffect(()=>{
    if (user){
      setEditedUser(user)
    }
  },[user])

  return (
    <>
      <Sidebar />
      <main className="settings-main-div">
        <SettingsHead onSave={handleSave} />
        <InfoCard editedUser={editedUser} setEditedUser={setEditedUser} />
        <AccountSecurity />
        <NotificationInfo />
        <div className="row">
          <Appearence setTheme={setTheme}/>
          <Storage />
        </div>
      </main>
    </>
  );
}

export default Settings;
