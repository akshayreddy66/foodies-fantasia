import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

const orderStatuses = [
  "Order Placed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

export default function AdminPage() {
  const [foods, setFoods] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  const [editId, setEditId] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchFoods();
    fetchOrders();
  }, []);

  const fetchFoods = async () => {
    const snapshot = await getDocs(collection(db, "foods"));
    const data = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    setFoods(data);
  };

  const fetchOrders = async () => {
    const snapshot = await getDocs(collection(db, "orders"));
    const data = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    setOrders(data);
  };

  const clearForm = () => {
    setEditId("");
    setName("");
    setPrice("");
    setCategory("");
    setImage("");
    setDescription("");
  };

  const addFood = async () => {
    if (!name || !price || !category || !image) {
      alert("Please fill all fields");
      return;
    }

    await addDoc(collection(db, "foods"), {
      name,
      price: Number(price),
      category: category.trim(),
      image,
      description,
    });

    alert("Food Added Successfully");
    clearForm();
    fetchFoods();
  };

  const editFood = (food: any) => {
    setEditId(food.id);
    setName(food.name);
    setPrice(String(food.price));
    setCategory(food.category);
    setImage(food.image);
    setDescription(food.description || "");
  };

  const updateFood = async () => {
    if (!editId) return;

    await updateDoc(doc(db, "foods", editId), {
      name,
      price: Number(price),
      category: category.trim(),
      image,
      description,
    });

    alert("Food Updated Successfully");
    clearForm();
    fetchFoods();
  };

  const deleteFood = async (id: string) => {
    const confirmDelete = confirm("Are you sure you want to delete this food?");
    if (!confirmDelete) return;

    await deleteDoc(doc(db, "foods", id));

    alert("Food Deleted Successfully");
    fetchFoods();
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    await updateDoc(doc(db, "orders", orderId), {
      status,
    });

    alert("Order status updated");
    fetchOrders();
  };

  return (
    <div className="min-h-screen bg-orange-50 p-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-orange-500 text-center">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-5">
              {editId ? "Edit Food" : "Add Food"}
            </h2>

            <input
              type="text"
              placeholder="Food Name"
              className="w-full border p-3 rounded-lg mb-4"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Price"
              className="w-full border p-3 rounded-lg mb-4"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />

            <input
              type="text"
              placeholder="Category"
              className="w-full border p-3 rounded-lg mb-4"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <input
              type="text"
              placeholder="Image URL"
              className="w-full border p-3 rounded-lg mb-4"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />

            <textarea
              placeholder="Description"
              className="w-full border p-3 rounded-lg mb-4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {image && (
              <img
                src={image}
                alt="preview"
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
            )}

            {editId ? (
              <div className="flex gap-3">
                <button
                  onClick={updateFood}
                  className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold"
                >
                  Update Food
                </button>

                <button
                  onClick={clearForm}
                  className="w-full bg-gray-500 text-white py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={addFood}
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold"
              >
                Add Food
              </button>
            )}
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-5">Manage Foods</h2>

            <div className="space-y-4 max-h-[650px] overflow-y-auto">
              {foods.length === 0 ? (
                <p>No foods added yet.</p>
              ) : (
                foods.map((food) => (
                  <div
                    key={food.id}
                    className="flex gap-4 border rounded-xl p-3 items-center"
                  >
                    <img
                      src={food.image}
                      alt={food.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    <div className="flex-1">
                      <h3 className="font-bold">{food.name}</h3>
                      <p className="text-sm text-gray-500">{food.category}</p>
                      <p className="font-semibold">₹{food.price}</p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => editFood(food)}
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteFood(food.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bg-white shadow-xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-5">Manage Orders</h2>

          {orders.length === 0 ? (
            <p>No orders yet.</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {orders.map((order) => (
                <div key={order.id} className="border rounded-xl p-4">
                  <h3 className="font-bold mb-2">Order ID: {order.id}</h3>

                  <p>
                    <b>User:</b> {order.userName}
                  </p>

                  <p>
                    <b>Email:</b> {order.email}
                  </p>

                  <p>
                    <b>Total:</b> ₹{order.total}
                  </p>

                  <p>
                    <b>Address:</b> {order.address}
                  </p>

                  <p>
                    <b>Current Status:</b>{" "}
                    <span className="text-orange-500 font-bold">
                      {order.status}
                    </span>
                  </p>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value)
                    }
                    className="w-full border p-3 rounded-lg mt-4"
                  >
                    {orderStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}