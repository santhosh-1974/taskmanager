import React, { useState } from 'react';
import api from '../api/axios';

const TaskForm = ({ onTaskCreated }) => {
    const [title, setTitle] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [status, setStatus] = useState('Pending');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        setLoading(true);
        try {
            const payload = { title, status };
            if (dueDate) payload.dueDate = dueDate;

            await api.post('/task', payload);
            setTitle('');
            setDueDate('');
            setStatus('Pending');
            if (onTaskCreated) onTaskCreated();
        } catch (err) {
            console.error(err);
            alert('Failed to create task');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-5 items-start sm:items-end bg-white/40 p-5 rounded-xl border border-white/60 shadow-inner">
            <div className="flex-1 w-full">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">What needs to be done?</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="E.g., Review project documentation..."
                    className="w-full px-4 py-3 bg-white/80 border border-gray-200/80 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 shadow-sm text-sm font-medium placeholder-gray-400"
                    required
                />
            </div>

            <div className="w-full sm:w-auto">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">Due Date</label>
                <div className="relative">
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="w-full sm:w-40 px-4 py-3 bg-white/80 border border-gray-200/80 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 shadow-sm text-sm font-medium text-gray-700 hover:bg-white"
                    />
                </div>
            </div>

            <div className="w-full sm:w-auto">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full sm:w-40 px-4 py-3 border border-gray-200/80 rounded-xl bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 shadow-sm text-sm font-medium text-gray-700 hover:bg-white"
                >
                    <option value="Pending">🕒 Pending</option>
                    <option value="In process">🔄 In process</option>
                    <option value="Completed">✅ Completed</option>
                </select>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-500/30 transition-all duration-300 disabled:opacity-50 shadow-md hover:shadow-lg transform active:scale-95 flex items-center justify-center gap-2"
            >
                {loading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Adding...
                    </>
                ) : (
                    <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                        Add Task
                    </>
                )}
            </button>
        </form>
    );
};

export default TaskForm;
