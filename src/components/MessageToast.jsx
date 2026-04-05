import { ToastContext } from "../context/ToastContext";
import {useContext ,useEffect} from "react";

function MessageToast() {
  const { message ,setMessage} = useContext(ToastContext);

  useEffect(()=>{
    if(message){
      const timer = setTimeout(() => {
        setMessage("");
      },2000);

      return () => clearTimeout(timer);
    }
  },[message])

  if (!message) return null;
  return (
    <div className="toast-container">
      <div
        className="toast align-items-center"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div class="d-flex">
          <div class="toast-body">{message}</div>
          <button
            onClick={()=>setMessage("")}
            className="btn-close me-2 m-auto"
          ></button>
        </div>
      </div>
    </div>
  );
}

export default MessageToast;
