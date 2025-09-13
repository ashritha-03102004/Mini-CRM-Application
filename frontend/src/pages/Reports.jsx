import { useEffect, useState } from "react";
import api from "../api/axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function Reports() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    const { data } = await api.get("/customers"); 
    const allCustomers = data.customers;
    let allLeads = [];
    for (let c of allCustomers) {
      const { data: customerDetail } = await api.get(`/customers/${c._id}`);
      allLeads = [...allLeads, ...customerDetail.leads];
    }
    setLeads(allLeads);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const grouped = leads.reduce((acc, l) => {
    acc[l.status] = (acc[l.status] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(grouped).map(([status, count]) => ({ name: status, value: count }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Leads Report</h2>
      <PieChart width={400} height={400}>
        <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={120}>
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
