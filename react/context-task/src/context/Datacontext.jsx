import { createContext, useState } from "react";

// named export
export const contextValue = createContext();

const Datacontext = ({ children }) => {
  const [theme, settheme] = useState("light");

  return (
    <contextValue.Provider value={[theme, settheme]}>
      {children}
    </contextValue.Provider>
  );
};

// default export
export default Datacontext;
