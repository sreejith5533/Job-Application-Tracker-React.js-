import { useState } from "react";

function usePasswordToggle(){
  const [showPassword , setShowPassword] = useState(false);

  const toggle = ()=>{
    setShowPassword(!showPassword);
  }

  return {
    type : showPassword ? "text" : "password",
    icon : showPassword ? "fa-eye" : "fa-eye-slash",
    toggle
  }
}



export default usePasswordToggle;