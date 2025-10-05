import React, { createContext, useState, useContext } from "react";

const HeaderRenderContext = createContext();

export const HeaderRenderProvider = ({ children }) => {
  const [hasRendered, setHasRendered] = useState(false);

  return (
    <HeaderRenderContext.Provider value={{ hasRendered, setHasRendered }}>
      {children}
    </HeaderRenderContext.Provider>
  );
};

export const useHeaderRender = () => useContext(HeaderRenderContext);
