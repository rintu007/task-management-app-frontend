
    import React, { useEffect, useState } from 'react';
    import axios from 'axios';
    import socketIOClient from "socket.io-client";

    const SOCKET_SERVER_URL = "http://localhost:5000";

    const App = () => {
        const [tasks, setTasks] = useState([]);
        const [role, setRole] = useState(''); // Role: Admin, Manager, Member

        useEffect(() => {
            const socket = socketIOClient(SOCKET_SERVER_URL);

            // Listen for real-time task updates
            socket.on("task-updated", (task) => {
                setTasks(prevTasks => prevTasks.map(t => t.id === task.id ? task : t));
            });

            return () => socket.disconnect();
        }, []);

        const fetchTasks = async () => {
            const response = await axios.get('/tasks'); // API to fetch tasks
            setTasks(response.data);
        };

        useEffect(() => {
            fetchTasks();
        }, []);

        const handleRoleChange = async (newRole) => {
            await axios.post('/user/role', { role: newRole }); // API to change user role
            setRole(newRole);
        };

        return (
            <div>
                <h1>Task Management</h1>
                <div>
                    <button onClick={() => handleRoleChange('Manager')}>Switch to Manager</button>
                    <button onClick={() => handleRoleChange('Admin')}>Switch to Admin</button>
                    <button onClick={() => handleRoleChange('Member')}>Switch to Member</button>
                </div>

                {role === 'Admin' && <button>Create Task</button>}
                {tasks.map(task => (
                    <div key={task.id}>
                        <h3>{task.name}</h3>
                        <p>{task.status}</p>
                    </div>
                ))}
            </div>
        );
    };

    export default App;
    