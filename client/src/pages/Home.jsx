import React, { useState } from "react";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";

const Home = () => {
  const [reload, setReload] = useState(false);
  const refresh = () => setReload(!reload);

  return (
    <div className="container mx-auto p-4">
      <ProductForm onAdd={refresh} />
      <ProductList key={reload} />
    </div>
  );
};

export default Home;



// import React from "react";
// import ProductForm from "../components/ProductForm";
// import ProductList from "../components/ProductList";

// const Home = ({ userName }) => {
//   return (
//     <div className="p-6">
      
//       <ProductForm />
//       <ProductList />
//     </div>
//   );
// };

// export default Home;
