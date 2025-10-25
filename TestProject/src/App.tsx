import { Routes, Route, Link } from "react-router-dom";
import Restaurant from "./pages/Restaurant";
import AdminPage from "./pages/admin/RestaurantManagement";
function App() {
  

  return (
    <div>
      <nav className="flex gap-5">
        <Link to="/restaurant">restaurant</Link>
        <Link to="/admin">admin</Link>
      </nav>
      <main className="">
        <Routes>
        <Route path="/restaurant" element={<Restaurant />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
      </main>
    </div>
  )
}

export default App
