import { Link } from "react-router-dom";


const TicketCard = ({ ticket }) => {
const slaBadgeColor = ticket.breached ? 'bg-red-500' : 'bg-green-500';
return (
<Link to={`/tickets/${ticket.id}`} className="block border p-4 rounded shadow hover:bg-gray-50">
<div className="flex justify-between">
<h2 className="font-bold">{ticket.title}</h2>
<span className={`${slaBadgeColor} text-white px-2 py-1 rounded text-sm`}>{ticket.breached ? 'SLA Breached' : 'SLA OK'}</span>
</div>
<p>{ticket.description.slice(0,100)}...</p>
<p className="text-sm text-gray-500">Status: {ticket.status} | Priority: {ticket.priority}</p>
</Link>
);
};


export default TicketCard;