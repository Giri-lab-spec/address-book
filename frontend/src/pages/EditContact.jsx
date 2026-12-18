import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditContact() {

    const { id } = useParams();
    const { state } = useLocation();
    const navigate = useNavigate();

    const [contact, setContact] = useState(
        state?.contact || null
    );

    if (!contact) {
        return <p>Contact data unavailable. Return to dashboard.</p>;
    }

    const handleChange = (e) => {
        setContact({
            ...contact,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.put(`/contacts/${id}`, contact);

            alert("Contact updated successfully!");
            navigate("/dashboard");

        } catch (error) {
            alert("Unable to update contact");
        }
    };

    return (
        <div className="form-container">

            <h2>Edit Contact</h2>

            <form onSubmit={handleSubmit}>

                {["name", "mobile", "email", "address",
                  "organization", "notes"].map(field => (
                    <input
                        key={field}
                        name={field}
                        placeholder={field}
                        value={contact[field] || ""}
                        onChange={handleChange}
                    />
                ))}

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

                <button type="submit">Update Contact</button>

            </form>
        </div>
    );
}

export default EditContact;