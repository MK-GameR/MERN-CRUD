import React, { useState, useEffect } from "react";
import axios from "axios";

const UserCRUD = () => {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        age: "",
    });

    const [editing, setEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        const res = await axios.get("http://localhost:5000/api/users");
        setUsers(res.data);
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editing) {
            await axios.put(
                `http://localhost:5000/api/users/${editId}`,
                form
            );
            setEditing(false);
            setEditId(null);
        } else {
            await axios.post(
                "http://localhost:5000/api/users",
                form
            );
        }

        setForm({
            name: "",
            email: "",
            age: "",
        });

        fetchUsers();
    };

    const handleEdit = (user) => {
        setForm({
            name: user.name,
            email: user.email,
            age: user.age,
        });

        setEditing(true);
        setEditId(user._id);
    };

    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:5000/api/users/${id}`);
        fetchUsers();
    };

    return (
        <div>
            <h1>MERN CRUD Application</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={form.age}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editing ? "Update User" : "Add User"}
                </button>
            </form>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                            <td>
                                <button
                                    type="button"
                                    onClick={() => handleEdit(user)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleDelete(user._id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserCRUD;