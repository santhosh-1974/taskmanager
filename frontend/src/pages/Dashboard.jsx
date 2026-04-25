import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const res = await api.get('/task');
            setTasks(res.data.tasks);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const handleTaskCreated = () => {
        fetchTasks();
    };

    const handleTaskDeleted = async (id) => {
        try {
            await api.delete(`/task/${id}`);
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const handleTaskUpdated = async (id, updatedData) => {
        try {
            await api.patch(`/task/${id}`, updatedData);
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'Completed').length,
        pending: tasks.filter(t => t.status === 'Pending' || t.status === 'In process').length
    };

    return (
        <div className="min-h-screen p-4 sm:p-8 animate-fade-in relative">
            <div className="max-w-4xl mx-auto space-y-8 relative z-10 animate-slide-up">
                {/* Header Dashboard section */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between glass-panel p-6 sm:p-8 rounded-2xl gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                        </div>
                        <div>
                            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 drop-shadow-sm">Dashboard</h1>
                            <p className="text-sm font-medium text-gray-600 mt-1">Hello! Here's your task overview for today.</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-200/50">
                        {/* Quick stats */}
                        <div className="hidden sm:flex gap-4 mr-4">
                            <div className="text-center">
                                <span className="block text-2xl font-bold tracking-tight text-blue-700">{stats.completed}</span>
                                <span className="text-xs uppercase tracking-wider font-semibold text-gray-500">Done</span>
                            </div>
                            <div className="text-center">
                                <span className="block text-2xl font-bold tracking-tight text-purple-700">{stats.pending}</span>
                                <span className="text-xs uppercase tracking-wider font-semibold text-gray-500">Wait</span>
                            </div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex-1 sm:flex-none px-5 py-2.5 bg-white/60 border border-gray-200/80 rounded-xl text-sm font-bold text-gray-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all shadow-sm active:scale-95"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>

                {/* Create Task Form */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl transition-all hover:shadow-lg">
                    <h2 className="text-lg font-bold mb-5 text-gray-800 flex items-center gap-2">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                        Create New Task
                    </h2>
                    <TaskForm onTaskCreated={handleTaskCreated} />
                </div>

                {/* Task List */}
                <div className="glass-panel rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="px-6 sm:px-8 py-5 border-b border-gray-200/50 bg-white/40 flex justify-between items-center">
                        <h2 className="text-lg font-bold text-gray-800 tracking-tight">Your Tasks</h2>
                        <span className="bg-gradient-to-r from-blue-100 to-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full border border-indigo-200/50 shadow-sm">
                            {stats.total} total {stats.total === 1 ? 'task' : 'tasks'}
                        </span>
                    </div>

                    <div className="p-6 sm:p-8 bg-white/30 backdrop-blur-md">
                        {loading ? (
                            <div className="flex flex-col justify-center items-center py-12 gap-4">
                                <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-200 border-t-blue-600 shadow-sm"></div>
                                <p className="text-sm font-medium text-gray-500 animate-pulse">Loading your tasks...</p>
                            </div>
                        ) : tasks.length === 0 ? (
                            <div className="text-center py-16 px-4 bg-white/40 rounded-2xl border border-gray-100/50 shadow-inner">
                                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                                    <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
                                </div>
                                <p className="text-lg font-bold text-gray-800 mb-2">You're all caught up!</p>
                                <p className="text-sm font-medium text-gray-500 max-w-sm mx-auto">You don't have any tasks right now. Create a new task above to get started working.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {tasks.map((task, index) => (
                                    <div key={task._id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms`, opacity: 0, animationFillMode: 'forwards' }}>
                                        <TaskItem
                                            task={task}
                                            onDelete={handleTaskDeleted}
                                            onUpdate={handleTaskUpdated}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer info */}
                <div className="text-center pb-8 mt-12">
                    <p className="text-xs font-semibold text-gray-500/80 uppercase tracking-wider">
                        TASK MANAGER {new Date().getFullYear()}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
