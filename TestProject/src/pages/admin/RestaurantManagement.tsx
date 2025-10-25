import { useState, useEffect } from "react";
import axios from "axios";

interface RestaurantType {
  id: number;
  name: string;
  image: string;
  category: string;
  promotion: string;
  description: string;
  date: string;
  party: number;
}

const AdminPage = () => {
  const [restaurants, setRestaurants] = useState<RestaurantType[]>([]);
  const [newRestaurant, setNewRestaurant] = useState<Partial<RestaurantType>>({});

  // 1️⃣ Fetch data ตอน mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get<RestaurantType[]>("/restaurantData.json");
        setRestaurants(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  // 2️⃣ Edit field
  const handleEdit = (
    id: number,
    field: keyof RestaurantType,
    value: string | number
  ) => {
    setRestaurants((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  // 3️⃣ Add new restaurant
  const handleChange = (field: keyof RestaurantType, value: string | number) => {
    setNewRestaurant((prev) => ({ ...prev, [field]: value }));
  };

  const addRestaurant = async () => {
    if (!newRestaurant.name) return alert("กรุณากรอกชื่อร้าน");

    const restaurantToAdd: RestaurantType = {
      id: Date.now(),
      name: newRestaurant.name!,
      image: newRestaurant.image || "/default.png",
      category: newRestaurant.category || "อื่นๆ",
      promotion: newRestaurant.promotion || "",
      description: newRestaurant.description || "",
      date: newRestaurant.date || "",
      party: newRestaurant.party || 0,
    };

    setRestaurants((prev) => [...prev, restaurantToAdd]);

    // ส่งไป backend mock
    try {
      await axios.post("/api/restaurants", restaurantToAdd);
      alert("Added successfully!");
    } catch (err) {
      console.error(err);
    }

    setNewRestaurant({});
  };

  // 4️⃣ Delete restaurant
  const deleteRestaurant = async (id: number) => {
    setRestaurants((prev) => prev.filter((r) => r.id !== id));

    // ส่งไป backend mock
    try {
      await axios.delete(`/api/restaurants/${id}`);
      alert("Deleted successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Admin Page</h1>

      {/* Form เพิ่มร้านใหม่ */}
      <div className="border p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">Add New Restaurant</h2>
        <input
          type="text"
          placeholder="Name"
          value={newRestaurant.name || ""}
          onChange={(e) => handleChange("name", e.target.value)}
          className="border p-1 mr-2"
        />
        <input
          type="text"
          placeholder="Category"
          value={newRestaurant.category || ""}
          onChange={(e) => handleChange("category", e.target.value)}
          className="border p-1 mr-2"
        />
        <input
          type="text"
          placeholder="Promotion"
          value={newRestaurant.promotion || ""}
          onChange={(e) => handleChange("promotion", e.target.value)}
          className="border p-1 mr-2"
        />
        <input
          type="text"
          placeholder="Description"
          value={newRestaurant.description || ""}
          onChange={(e) => handleChange("description", e.target.value)}
          className="border p-1 mr-2"
        />
        <button
          onClick={addRestaurant}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add
        </button>
      </div>

      {/* Table / List ของร้าน */}
      <div className="space-y-2">
        {restaurants.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between border p-2 rounded"
          >
            <div className="flex space-x-2 items-center">
              <input
                value={r.name}
                onChange={(e) => handleEdit(r.id, "name", e.target.value)}
                className="border p-1"
              />
              <input
                value={r.category}
                onChange={(e) => handleEdit(r.id, "category", e.target.value)}
                className="border p-1"
              />
              <input
                value={r.promotion}
                onChange={(e) => handleEdit(r.id, "promotion", e.target.value)}
                className="border p-1"
              />
            </div>
            <button
              onClick={() => deleteRestaurant(r.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPage;
