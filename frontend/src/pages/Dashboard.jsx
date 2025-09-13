import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  const fetchCustomers = async () => {
    const { data } = await api.get(`/customers?search=${search}`);
    setCustomers(data.customers);
  };

  useEffect(() => {
    fetchCustomers();
  }, [search]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Customers</h2>
      <input
        type="text"
        placeholder="Search..."
        className="border p-2 mb-4"
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {customers.map((c) => (
          <li key={c._id} className="border p-2 mb-2 flex justify-between">
            <span>{c.name} - {c.email}</span>
            <Link to={`/customers/${c._id}`} className="text-blue-600">View</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
