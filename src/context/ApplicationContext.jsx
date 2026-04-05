import { createContext ,useState ,useEffect } from "react";

export const ApplicationContext = createContext(); 


export const ApplicationProvider = ({children}) =>{

  const [applications, setApplications] = useState(()=>{
    return JSON.parse(localStorage.getItem("values")) || [];
  });

  useEffect(()=>{
    localStorage.setItem("values",JSON.stringify(applications));
  },[applications]);



  return (
    <ApplicationContext.Provider value={{applications ,setApplications}}>{children}</ApplicationContext.Provider>
  )

}