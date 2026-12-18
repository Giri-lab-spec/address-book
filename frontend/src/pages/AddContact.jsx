import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AddContact() {

    const navigate = useNavigate();

    const [contact, setContact] = useState({
        name: "",
        mobile: "",
        email: "",
        address: "",
        organization: "",
        category: "Personal",
        notes: ""
    });

    const handleChange = (e) => {
        setContact({
            ...contact,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!/^[0-9]{10,15}$/.test(contact.mobile)) {
            alert("Enter a valid mobile number");
            return;
        }

        try {
            await API.post("/contacts", contact);

            alert("Contact added successfully!");
            navigate("/dashboard");

        } catch (error) {
            alert(error.response?.data?.message || "Failed to add contact");
        }
    };

    return (
        <div className="form-container">

            <h2>Add New Contact</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Full Name"
                    value={contact.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="mobile"
                    placeholder="Mobile Number"
                    value={contact.mobile}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={contact.email}
                    onChange={handleChange}
                />

                <input
                    name="address"
                    placeholder="Home / Office Address"
                    value={contact.address}
                    onChange={handleChange}
                />

                <input
                    name="organization"
                    placeholder="Organization"
                    value={contact.organization}
                    onChange={handleChange}
                />

                <select
                    name="category"
                    value={contact.category}
                    onChange={handleChange}
                >
                    <option>Personal</option>
                    <option>Professional</option>
                    <option>Family</option>
                    <option>Friends</option>
                </select>

                <textarea
                    name="notes"
                    placeholder="Additional Notes"
                    value={contact.notes}
                    onChange={handleChange}
                />

                <button type="submit">Save Contact</button>

            </form>
        </div>
    );
}

export default AddContact;