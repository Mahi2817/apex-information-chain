import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Operations() {
  const [stock, setStock] = useState([]);
  const [prForm, setPrForm] = useState({
    item: 'CKD-0024 drive unit',
    quantity: 10,
    supplier: 'Vehicle & Parts PLC',
    blocksWO: 'WO-2294',
    value: 4100000,
    neededBy: '2026-12-28',
    reason: 'Clearance delay at bond',
  });
  const [savedNotice, setSavedNotice] = useState('');

  const loadStock = async () => {
    try {
      const { data } = await api.get('/operations/stock');
      setStock(data);
    } catch {
      setStock([]);
    }
  };

  useEffect(() => {
    loadStock();
  }, []);

  const raisePurchaseRequest = async (e) => {
    e.preventDefault();
    await api.post('/operations/purchase-requests', prForm);
    setSavedNotice('Purchase request submitted for approval.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Operations & Stock</h2>
        <p className="text-sm text-gray-500">Yard inventory, reservations, and kit purchase requests</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3">Stock Code</th>
              <th className="px-4 py-3">Model</th>
              <th className="px-4 py-3">Variant</th>
              <th className="px-4 py-3">Yard</th>
              <th className="px-4 py-3">In Yard</th>
              <th className="px-4 py-3">Reserved</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {stock.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 font-medium">{row.stockCode}</td>
                <td className="px-4 py-3">{row.model}</td>
                <td className="px-4 py-3 text-gray-600">{row.variant}</td>
                <td className="px-4 py-3 text-gray-600">{row.yard}</td>
                <td className="px-4 py-3">{row.inYard}</td>
                <td className="px-4 py-3">{row.reserved}</td>
                <td className="px-4 py-3 text-xs font-semibold">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={raisePurchaseRequest} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
        <h3 className="font-bold text-gray-900">Raise a purchase request</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            value={prForm.item}
            onChange={(e) => setPrForm({ ...prForm, item: e.target.value })}
            placeholder="Item"
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="number"
            value={prForm.quantity}
            onChange={(e) => setPrForm({ ...prForm, quantity: e.target.value })}
            placeholder="Quantity"
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            value={prForm.supplier}
            onChange={(e) => setPrForm({ ...prForm, supplier: e.target.value })}
            placeholder="Supplier"
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            value={prForm.blocksWO}
            onChange={(e) => setPrForm({ ...prForm, blocksWO: e.target.value })}
            placeholder="Blocks work order"
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="number"
            value={prForm.value}
            onChange={(e) => setPrForm({ ...prForm, value: e.target.value })}
            placeholder="Value (ETB)"
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="date"
            value={prForm.neededBy}
            onChange={(e) => setPrForm({ ...prForm, neededBy: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <input
          value={prForm.reason}
          onChange={(e) => setPrForm({ ...prForm, reason: e.target.value })}
          placeholder="Why now"
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
        <div className="flex items-center gap-4">
          <button className="bg-[#16db2d] text-[#07260d] font-semibold px-4 py-2 rounded-lg text-sm">
            Raise request
          </button>
          {savedNotice && <span className="text-sm text-emerald-700">{savedNotice}</span>}
        </div>
      </form>
    </div>
  );
}