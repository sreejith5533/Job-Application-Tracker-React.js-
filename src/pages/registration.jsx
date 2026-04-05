import RegistrationHeader from "../components/RegistrationHeader";
import RegistrationForm  from "../components/RegistrationForm";

function RegistrationPage({}){
  return (
    <div className="register-page">
      <RegistrationHeader text="Already have an account?" buttonText="Login" showButton={true}  path="/login"/>
      <RegistrationForm />
    </div>
  )
}


export default RegistrationPage;