import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();

  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        navigate("/login");
        return;
      }

      setUser(currentUser);
      setName(currentUser.displayName || "");

      const userRef = doc(db, "users", currentUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const data = userSnap.data();
        setName(data.name || currentUser.displayName || "");
        setPhone(data.phone || "");
        setAddress(data.address || "");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const saveProfile = async () => {
    if (!user) return;

    await setDoc(doc(db, "users", user.uid), {
      name,
      email: user.email,
      phone,
      address,
      photoURL: user.photoURL || "",
    });

    alert("Profile updated successfully");
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <img
          src={user?.photoURL || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
          alt="profile"
          className="w-28 h-28 rounded-full mx-auto mb-4"
        />

        <h1 className="text-3xl font-bold text-orange-500 text-center mb-6">
          My Profile
        </h1>

        <label className="font-semibold">Name</label>
        <input
          className="w-full border p-3 rounded-lg mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />

        <label className="font-semibold">Email</label>
        <input
          className="w-full border p-3 rounded-lg mb-4 bg-gray-100"
          value={user?.email || ""}
          disabled
        />

        <label className="font-semibold">Phone</label>
        <input
          className="w-full border p-3 rounded-lg mb-4"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone number"
        />

        <label className="font-semibold">Address</label>
        <textarea
          className="w-full border p-3 rounded-lg mb-4"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter delivery address"
        />

        <button
          onClick={saveProfile}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold mb-3"
        >
          Save Profile
        </button>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold"
        >
          Logout
        </button>
      </div>
    </div>
  );
}