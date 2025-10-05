import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../API/axios";
import CommentThread from "../Components/CommentThread";


const TicketDetail = () => {
const { id } = useParams();
const [ticket, setTicket] = useState(null);
const [comment, setComment] = useState('');


const fetchTicket = async () => {
const res = await API.get(`/tickets/${id}`);
setTicket(res.data);
};


const addComment = async () => {
if(!comment) return;
await API.post(`/tickets/${id}/comments`, { content: comment });
setComment('');
fetchTicket();
};


useEffect(()=>{ fetchTicket(); }, []);


if(!ticket) return <p>Loading...</p>;


return (
<div className="p-6 max-w-2xl mx-auto">
<h1 className="text-2xl font-bold mb-2">{ticket.title}</h1>
<p className="mb-2">{ticket.description}</p>
<p className="text-sm text-gray-500 mb-2">Status: {ticket.status} | Priority: {ticket.priority}</p>
<span className={`${ticket.breached ? 'bg-red-500' : 'bg-green-500'} text-white px-2 py-1 rounded text-sm mb-4 inline-block`}>{ticket.breached ? 'SLA Breached' : 'SLA OK'}</span>


<h2 className="text-xl font-bold mt-4 mb-2">Comments</h2>
<div className="flex flex-col gap-2 mb-4">
<textarea placeholder="Add a comment" value={comment} onChange={e=>setComment(e.target.value)} className="border p-2 rounded" />
<button onClick={addComment} className="bg-blue-600 text-white px-4 py-2 rounded w-32">Post Comment</button>
</div>


<CommentThread comments={ticket.comments || []} />
</div>
);
};


export default TicketDetail;