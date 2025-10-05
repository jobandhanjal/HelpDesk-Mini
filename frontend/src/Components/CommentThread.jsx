const CommentThread = ({ comments }) => {
const renderComments = (commentList, level=0) => (
commentList.map(c => (
<div key={c.id} style={{ marginLeft: level*20 }} className="border-l pl-2 mb-2">
<p className="text-sm font-semibold">{c.author_id}</p>
<p>{c.content}</p>
{c.children && renderComments(c.children, level+1)}
</div>
))
);
return <div>{renderComments(comments)}</div>;
};


export default CommentThread;