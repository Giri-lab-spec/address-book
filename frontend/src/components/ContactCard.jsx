function ContactCard({ contact, onEdit, onDelete }) {

    return (
        <div className="contact-card">

            <h3>{contact.name}</h3>

            <p>Mobile: {contact.mobile}</p>

            <p>Email: {contact.email || "N/A"}</p>

            <p>Address: {contact.address || "N/A"}</p>

            <p>Organization: {contact.organization || "N/A"}</p>

            <p>Category: {contact.category}</p>

            <p>Notes: {contact.notes || "N/A"}</p>

            <button onClick={() => onEdit(contact)}>
                Edit
            </button>

            <button onClick={() => onDelete(contact._id)}>
                Delete
            </button>

        </div>
    );
}

export default ContactCard;