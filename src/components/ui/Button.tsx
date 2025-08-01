import React from "react";

const Button = ({ children, ...props }: any) => (
  <button
    {...props}
    className="bg-[#B2FF33] text-black px-6 py-3 rounded-2xl text-lg shadow-lg hover:scale-105 transition"
  >
    {children}
  </button>
);

export default Button;
