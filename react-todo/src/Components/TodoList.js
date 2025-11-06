import React, { useState } from 'react';
import Task from './Task';

const TodoList = () => {
    const [tasks, setTasks] = useState([{ title: 'Do shopping', description: 'Buy milk and eggs', priority: 'high', category: 'family', dueDate: '14-09-2023' }, { title: 'Study React', description: '', priority: 'medium', category: 'study', dueDate: '' }, { title: 'Go to the gym', description: '', priority: 'low', category: 'workout', dueDate: '05-8-2023' },]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('');
    const [category, setCategory] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const newTask = { title, description, priority, category, dueDate };
        setTasks([...tasks, newTask]);
        setTitle('');
        setDescription('');
        setPriority('');
        setCategory('');
        setDueDate('');
    };

    return (
        <div className="container p-2">
            <section>
                <h1 className='text-center'>To-do List</h1>
                <form onSubmit={handleSubmit} className="mt-4">
                    <div className="form-group">
                        <label htmlFor='title' className='fw-semibold fs-5'>New Task</label>
                        <input type="text" className="form-control mb-2" id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor='description' className='fw-semibold fs-5'>Description</label>
                        <textarea className="form-control mb-2" id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description (optional)" />
                    </div>
                    <div className="form-group">
                        <label htmlFor='priority' className='fw-semibold fs-5'>Priority</label>
                        <select className="form-control mb-2" id="priority" value={priority} onChange={(e) => setPriority(e.target.value)} required>
                            <option value="">Select priority</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor='category' className='fw-semibold fs-5'>Category</label>
                        <select className="form-control mb-2" id="category" value={category} onChange={(e) => setCategory(e.target.value)} required>
                            <option value="">Select category</option>
                            <option value="work">Work</option>
                            <option value="study">Study</option>
                            <option value="workout">Workout</option>
                            <option value="family">Family</option>
                            <option value="leisure">Leisure</option>
                            <option value="finance">Finance</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor='due-date' className='fw-semibold fs-5'>Due Date</label>
                        <input type="date" id="due-date" className="form-control mb-2" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                    </div>
                    <button type="submit" className="btn btn-primary mt-4">Add New Task</button>
                </form>
            </section>
            {tasks.length > 0 && (
                <section id='section-todos'>
                    <h2 className='text-center'>My to-dos</h2>
                    <div className="mt-4 row row-cols-1 row-cols-md-3 g-2">
                        {tasks.map((task, index) => <Task key={index} task={task} />)}
                    </div>
                </section>
            )}
        </div>
    );
};

export default TodoList;