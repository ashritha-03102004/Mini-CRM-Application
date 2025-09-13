import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function CustomerDetail() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [leads, setLeads] = useState([]);

  const fetchCustomer = async () => {
    const { data } = await api.get(`/customers/${id}`);
    setCustomer(data.customer);
    setLeads(data.leads);
  };

  useEffect(() => {
    fetchCustomer();
  }, [id]);

  return (
    <div className="p-6">
      {customer && (
        <>
          <h2 className="text-2xl font-bold mb-4">{customer.name}</h2>
          <p>Email: {customer.email}</p>
          <p>Company: {customer.company}</p>
          <h3 className="mt-4 text-xl font-bold">Leads</h3>
          <ul>
            {leads.map((l) => (
              <li key={l._id} className="border p-2 mb-2">
                {l.title} - {l.status} (${l.value})
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
