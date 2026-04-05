import LoginForm from "../components/loginForm";
import "../assets/styles/loginForm.css";
import RegistrationHeader from "../components/RegistrationHeader";

function LoginPage() {
  return (
    <>
      <RegistrationHeader
        text="Don't have an account?"
        buttonText="Register"
        showButton={true}
        path="/registration"
      />
      <main className="main-div">
        <LoginForm />
      </main>
    </>
  );
}

export default LoginPage;
