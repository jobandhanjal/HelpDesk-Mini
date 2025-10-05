import { useState } from "react";
import API from "../API/axios";
import { useNavigate } from "react-router-dom";


const TicketCreate = () => {
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [priority, setPriority] = useState('medium');
const navigate = useNavigate();


const handleSubmit = async (e) => {
e.preventDefault();
await API.post('/tickets', { title, description, priority });
navigate('/tickets');
};


return (
<div className="p-6 max-w-lg mx-auto">
<h1 className="text-xl font-bold mb-4">Create Ticket</h1>
<form onSubmit={handleSubmit} className="flex flex-col gap-3">
<input type="text" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="border p-2 rounded" required />
<textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} className="border p-2 rounded" required />
<select value={priority} onChange={e=>setPriority(e.target.value)} className="border p-2 rounded">
<option value="low">Low</option>
<option value="medium">Medium</option>
<option value="high">High</option>
</select>
<button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
</form>
</div>
);
};


export default TicketCreate;