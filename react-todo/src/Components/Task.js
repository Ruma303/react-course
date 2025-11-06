import React from 'react';

const Task = ({ task }) => {
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'red';
            case 'medium': return 'orange';
            case 'low': return 'green';
            default: return 'black';
        }
    }
    return (
        <div className="card col">
            <div className="card-body">
                <h5 className="card-title">{task.title}</h5>
                {task.description && <p className="card-text">Description: {task.description}</p>}
                {task.priority && <p className="card-text fw-semibold" style={{ color: getPriorityColor(task.priority) }}>Priority: {task.priority}</p>}
                {task.category && <p className="card-text">Category: {task.category}</p>}
                {task.dueDate && <p className="card-text">Due Date: {task.dueDate}</p>}
            </div>
        </div>
    );
}

export default Task;