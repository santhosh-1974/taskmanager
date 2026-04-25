import React, { useState } from 'react';

const TaskItem = ({ task, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editStatus, setEditStatus] = useState(task.status);
    const [editDate, setEditDate] = useState(task.dueDate ? task.dueDate.split('T')[0] : '');

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Completed':
                return <span className="px-3 py-1 flex items-center gap-1.5 text-xs font-bold rounded-full bg-green-100/80 text-green-700 border border-green-200/60 shadow-sm"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>Completed</span>;
            case 'In process':
                return <span className="px-3 py-1 flex items-center gap-1.5 text-xs font-bold rounded-full bg-yellow-100/80 text-yellow-700 border border-yellow-200/60 shadow-sm"><div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>In Progress</span>;
            default:
                return <span className="px-3 py-1 flex items-center gap-1.5 text-xs font-bold rounded-full bg-gray-100/80 text-gray-700 border border-gray-200/60 shadow-sm"><div className="w-1.5 h-1.5 rounded-full bg-gray-500"></div>Pending</span>;
        }
    };

    const handleSave = () => {
        onUpdate(task._id, {
            title: editTitle,
            status: editStatus,
            dueDate: editDate || null
        });
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="bg-white/90 backdrop-blur-sm border-2 text-sm border-blue-300 rounded-xl p-5 shadow-lg flex flex-col sm:flex-row gap-4 items-start sm:items-center transform transition-all scale-[1.01] z-10 relative">
                <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="flex-1 px-4 py-2 bg-white/50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full font-medium"
                />
                <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="px-4 py-2 border bg-white/50 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
                />
                <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="px-4 py-2 border bg-white border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
                >
                    <option value="Pending">Pending</option>
                    <option value="In process">In process</option>
                    <option value="Completed">Completed</option>
                </select>
                <div className="flex gap-2 w-full sm:w-auto justify-end mt-2 sm:mt-0">
                    <button onClick={handleSave} className="px-4 py-2 font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm hover:shadow active:scale-95">Save</button>
                    <button onClick={() => setIsEditing(false)} className="px-4 py-2 font-bold bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 border border-gray-200 transition shadow-sm hover:shadow active:scale-95">Cancel</button>
                </div>
            </div>
        );
    }

    const isDone = task.status === 'Completed';

    return (
        <div className={`group relative bg-white/70 backdrop-blur-md border border-white/60 rounded-xl p-5 hover:bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden ${isDone ? 'opacity-80' : ''}`}>

            {/* Decorative vertical bar indicating status */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${isDone ? 'bg-green-400' : task.status === 'In process' ? 'bg-yellow-400' : 'bg-transparent'}`}></div>

            <div className="flex items-start gap-4 flex-1 pl-2">
                <div className="mt-0.5 relative flex items-center justify-center">
                    <input
                        type="checkbox"
                        checked={isDone}
                        onChange={(e) => {
                            onUpdate(task._id, { status: e.target.checked ? 'Completed' : 'Pending' });
                        }}
                        className="peer w-6 h-6 text-blue-600 border-2 rounded-md border-gray-300 focus:ring-blue-500 cursor-pointer transition-all duration-300 accent-blue-600 hover:scale-110"
                    />
                </div>
                <div className="flex-1">
                    <h3 className={`font-bold text-lg text-gray-800 transition-all duration-300 ${isDone ? 'line-through text-gray-400' : ''}`}>
                        {task.title}
                    </h3>
                    {task.dueDate && (
                        <p className={`text-xs font-semibold mt-1.5 flex items-center gap-1.5 ${isDone ? 'text-gray-400' : 'text-blue-600/80'}`}>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            {new Date(task.dueDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex flex-row items-center gap-4 justify-between sm:justify-end ml-12 sm:ml-0">
                {getStatusBadge(task.status)}

                <div className="flex gap-1.5 opacity-100 sm:opacity-0 sm:scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all hover:shadow-sm"
                        title="Edit"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                    </button>
                    <button
                        onClick={() => onDelete(task._id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all hover:shadow-sm"
                        title="Delete"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskItem;
