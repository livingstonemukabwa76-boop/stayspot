import React, { useState } from 'react';
import { Task } from '../types';
import { MOCK_TASKS } from '../constants';
import { CheckCircle, Circle, Filter, Plus, Calendar, Flag, MoreVertical, X, Check, Clock } from 'lucide-react';

const TasksView: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [filter, setFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTask, setNewTask] = useState<Partial<Task>>({
    title: '',
    description: '',
    priority: 'Medium',
    dueDate: new Date().toISOString().split('T')[0]
  });

  const handleToggleStatus = (taskId: string) => {
    setTasks(tasks.map(t => 
      t.id === taskId 
        ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' }
        : t
    ));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title) return;

    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title!,
      description: newTask.description || '',
      priority: newTask.priority as 'Low' | 'Medium' | 'High',
      dueDate: newTask.dueDate!,
      status: 'Pending',
      assignedTo: 'current-user'
    };

    setTasks([task, ...tasks]);
    setShowAddModal(false);
    setNewTask({ title: '', description: '', priority: 'Medium', dueDate: new Date().toISOString().split('T')[0] });
  };

  const filteredTasks = filter === 'All' 
    ? tasks 
    : tasks.filter(t => t.priority === filter);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-600 border-red-200';
      case 'Medium': return 'bg-amber-100 text-amber-600 border-amber-200';
      case 'Low': return 'bg-blue-100 text-blue-600 border-blue-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">My Tasks</h2>
          <p className="text-slate-500">Manage your daily activities and priorities</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary-600 text-white px-4 py-2.5 rounded-lg font-bold flex items-center shadow-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" /> New Task
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-slate-500 text-sm font-medium">Pending Tasks</p>
               <h3 className="text-3xl font-bold text-slate-800">{tasks.filter(t => t.status === 'Pending').length}</h3>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
               <Clock className="w-6 h-6" />
            </div>
         </div>
         <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-slate-500 text-sm font-medium">High Priority</p>
               <h3 className="text-3xl font-bold text-red-600">{tasks.filter(t => t.priority === 'High' && t.status === 'Pending').length}</h3>
            </div>
            <div className="p-3 bg-red-50 text-red-600 rounded-lg">
               <Flag className="w-6 h-6" />
            </div>
         </div>
         <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
               <p className="text-slate-500 text-sm font-medium">Completed</p>
               <h3 className="text-3xl font-bold text-green-600">{tasks.filter(t => t.status === 'Completed').length}</h3>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
               <CheckCircle className="w-6 h-6" />
            </div>
         </div>
      </div>

      {/* Main List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden min-h-[500px] flex flex-col">
        {/* Filter Bar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-4">
           <div className="flex items-center text-slate-500 font-medium text-sm">
             <Filter className="w-4 h-4 mr-2" /> Filter by Priority:
           </div>
           <div className="flex gap-2">
             {(['All', 'High', 'Medium', 'Low'] as const).map((p) => (
               <button
                 key={p}
                 onClick={() => setFilter(p)}
                 className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                   filter === p 
                     ? 'bg-slate-800 text-white border-slate-800' 
                     : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                 }`}
               >
                 {p}
               </button>
             ))}
           </div>
        </div>

        {/* Task List */}
        <div className="divide-y divide-slate-100 flex-1">
           {filteredTasks.length > 0 ? (
             filteredTasks.map(task => (
               <div key={task.id} className={`p-4 flex items-start group hover:bg-slate-50 transition-colors ${task.status === 'Completed' ? 'bg-slate-50/50' : ''}`}>
                  <button 
                    onClick={() => handleToggleStatus(task.id)}
                    className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      task.status === 'Completed' 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : 'border-slate-300 text-transparent hover:border-primary-500'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  
                  <div className="ml-4 flex-1">
                     <div className="flex justify-between items-start">
                        <div>
                           <h4 className={`text-base font-semibold ${task.status === 'Completed' ? 'text-slate-500 line-through decoration-slate-400' : 'text-slate-800'}`}>
                             {task.title}
                           </h4>
                           <p className={`text-sm mt-1 ${task.status === 'Completed' ? 'text-slate-400' : 'text-slate-500'}`}>
                             {task.description}
                           </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                           <span className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center ${getPriorityColor(task.priority)}`}>
                              <Flag className="w-3 h-3 mr-1" /> {task.priority}
                           </span>
                           <span className={`text-xs font-medium flex items-center ${
                             new Date(task.dueDate) < new Date() && task.status !== 'Completed' ? 'text-red-500' : 'text-slate-400'
                           }`}>
                              <Calendar className="w-3 h-3 mr-1" /> {task.dueDate}
                           </span>
                        </div>
                     </div>
                  </div>
               </div>
             ))
           ) : (
             <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                <CheckCircle className="w-16 h-16 mb-4 opacity-20" />
                <p>No tasks found for this filter.</p>
             </div>
           )}
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in-up">
              <div className="flex justify-between items-center p-5 border-b border-slate-100">
                 <h3 className="text-lg font-bold text-slate-800">Add New Task</h3>
                 <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                 </button>
              </div>
              <form onSubmit={handleAddTask} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Task Title</label>
                    <input 
                      autoFocus
                      type="text" 
                      required
                      placeholder="e.g., Verify tenant documents"
                      value={newTask.title}
                      onChange={e => setNewTask({...newTask, title: e.target.value})}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                 </div>
                 
                 <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
                    <textarea 
                      rows={3}
                      placeholder="Add details..."
                      value={newTask.description}
                      onChange={e => setNewTask({...newTask, description: e.target.value})}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-semibold text-slate-700 mb-1">Priority</label>
                       <select 
                         value={newTask.priority}
                         onChange={e => setNewTask({...newTask, priority: e.target.value as any})}
                         className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                       >
                          <option value="High">High</option>
                          <option value="Medium">Medium</option>
                          <option value="Low">Low</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-semibold text-slate-700 mb-1">Due Date</label>
                       <input 
                         type="date"
                         required
                         value={newTask.dueDate}
                         onChange={e => setNewTask({...newTask, dueDate: e.target.value})}
                         className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                       />
                    </div>
                 </div>

                 <div className="pt-4 flex justify-end gap-3">
                    <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-lg">Cancel</button>
                    <button type="submit" className="px-6 py-2 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 shadow-md">Create Task</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default TasksView;
