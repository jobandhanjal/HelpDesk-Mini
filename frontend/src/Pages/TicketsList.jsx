import { useState, useEffect } from "react";
import API from "../API/axios";
import TicketCard from "../Components/TicketCard";
import { Link } from "react-router-dom";


const TicketsList = () => {
const [tickets, setTickets] = useState([]);
const [page, setPage] = useState(1);
const [limit] = useState(10);


const fetchTickets = async () => {
const offset = (page - 1) * limit;
const res = await API.get(`/tickets?limit=${limit}&offset=${offset}`);
setTickets(res.data);
};


useEffect(() => { fetchTickets(); }, [page]);


return (
<div className="p-6">
<div className="flex justify-between items-center mb-4">
<h1 className="text-xl font-bold">Tickets</h1>
<Link to="/tickets/new" className="bg-blue-600 text-white px-4 py-2 rounded">New Ticket</Link>
</div>
<div className="grid gap-4">
{tickets.map(ticket => <TicketCard key={ticket.id} ticket={ticket} />)}
</div>
<div className="flex justify-between mt-4">
<button disabled={page===1} onClick={() => setPage(page-1)} className="px-4 py-2 bg-gray-200 rounded">Prev</button>
<button onClick={() => setPage(page+1)} className="px-4 py-2 bg-gray-200 rounded">Next</button>
</div>
</div>
);
};


export default TicketsList;