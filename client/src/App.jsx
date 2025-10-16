// import React, { useState } from "react";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import { Toaster } from "react-hot-toast";
// import Login from "./pages/Login";
// import { Routes, Route, Navigate } from "react-router-dom"; // <-- no Router here
// import ProductList from "./components/ProductList";

// const App = () => {
//   const [userName, setUserName] = useState(localStorage.getItem("userName") || "");

//   const PrivateRoute = ({ children }) => {
//     return userName ? children : <Navigate to="/login" />;
//   };

//   return (
//     <>
//       <Navbar userName={userName} />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login setUserName={setUserName} />} />
//         <Route
//           path="/dashboard"
//           element={
//             <PrivateRoute>
//               <div className="p-6">
//                 <h1 className="text-xl font-semibold mb-4">
//                   Welcome, {userName} 👋
//                 </h1>
//                 <ProductList />
//               </div>
//             </PrivateRoute>
//           }
//         />
//       </Routes>
//       <Toaster position="top-right" />
//     </>
//   );
// };

// export default App;

import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast";

const App = () => {
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "");

  const PrivateRoute = ({ children }) => {
    return userName ? children : <Navigate to="/login" />;
  };

  return (
    <>
      <Navbar userName={userName}  setUserName={setUserName} />
      <Routes>
        <Route path="/" element={<Register setUserName={setUserName} />} />
        <Route path="/login" element={<Login setUserName={setUserName} />} />
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home userName={userName} />
            </PrivateRoute>
          }
        />
      </Routes>
      <Toaster position="top-right" />
    </>
  );
};

export default App;
