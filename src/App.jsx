import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import CategoryPage from "./pages/drugs/CategoryPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/drugs/:category"
        element={<CategoryPage />}
      />
    </Routes>
  );
};

export default App;