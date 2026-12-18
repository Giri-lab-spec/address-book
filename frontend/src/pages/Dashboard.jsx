import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import ContactCard from "../components/ContactCard";

function Dashboard() {

    const [contacts, setContacts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    const navigate = useNavigate();

    const fetchContacts = async () => {
        try {
            const response = await API.get("/contacts", {
                params: { search, category }
            });

            setContacts(response.data);

        } catch (error) {
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
            }
        }
    };

    useEffect(() => {
        fetchContacts();
    }, [search, category]);

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this contact?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/contacts/${id}`);
            fetchContacts();

        } catch (error) {
            alert("Unable to delete contact");
        }
    };

    const handleEdit = (contact) => {
        navigate(`/edit/${contact._id}`, {
            state: { contact }
        });
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="dashboard">

            <header>
                <h1>My Address Book</h1>

                <button onClick={logout}>Logout</button>
            </header>

            <Link to="/add">
                <button>Add New Contact</button>
            </Link>

            <input
                type="text"
                placeholder="Search name, phone or organization"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <select
                value={category}
                onChange={e => setCategory(e.target.value)}
            >
                <option value="">All Categories</option>
                <option value="Personal">Personal</option>
                <option value="Professional">Professional</option>
                <option value="Family">Family</option>
                <option value="Friends">Friends</option>
            </select>

            <h2>Saved Contacts ({contacts.length})</h2>

            <div className="contact-list">

                {contacts.length === 0 ? (
                    <p>No contacts found.</p>
                ) : (
                    contacts.map(contact => (
                        <ContactCard
                            key={contact._id}
                            contact={contact}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))
                )}

            </div>

        </div>
    );
}

export default Dashboard;