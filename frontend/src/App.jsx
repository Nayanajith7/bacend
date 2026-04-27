import { useEffect, useState } from "react";
import { getItems } from "./api";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

export default function App() {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    try {
      const res = await getItems();
      console.log(res.data);
      setItems(res.data); // ✅ res.data only
    } catch (err) {
      console.log(err);
      setItems([]); // safety
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      <ItemForm onItemAdded={fetchItems} />
      <ItemList items={items} onRefresh={fetchItems} />
    </div>
  );
}