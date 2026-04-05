import RegistrationHeader from "../components/RegistrationHeader";
import PassResetForm from "../components/PassResetForm";
import "../assets/styles/passwordreset.css";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";


function PasswordReset() {
  const { user, setUser } = useContext(UserContext);
  return (
    <>
      <RegistrationHeader />
      <div className="form-container">
        <PassResetForm  user={user} setUser={setUser}/>
      </div>
    </>
  );
}

export default PasswordReset;
