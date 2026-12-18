const express = require("express");
const Contact = require("../models/Contact");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Apply authentication to all contact routes
router.use(authMiddleware);

// Add Contact
router.post("/", async (req, res) => {
    try {
        const contact = await Contact.create({
            ...req.body,
            userId: req.userId
        });

        res.status(201).json(contact);

    } catch (error) {
        res.status(400).json({
            message: "Unable to add contact"
        });
    }
});

// View, Search and Filter Contacts
router.get("/", async (req, res) => {
    try {
        const { search, category } = req.query;

        const query = {
            userId: req.userId
        };

        if (category) {
            query.category = category;
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { mobile: { $regex: search, $options: "i" } },
                { organization: { $regex: search, $options: "i" } }
            ];
        }

        const contacts = await Contact.find(query)
            .sort({ name: 1 });

        res.json(contacts);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch contacts"
        });
    }
});

// Edit Contact
router.put("/:id", async (req, res) => {
    try {
        const allowedFields = [
            "name", "mobile", "email",
            "address", "organization",
            "category", "notes"
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const contact = await Contact.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.userId
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!contact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.json(contact);

    } catch (error) {
        res.status(400).json({
            message: "Unable to update contact"
        });
    }
});

// Delete Contact
router.delete("/:id", async (req, res) => {
    try {
        const contact = await Contact.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!contact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.json({
            message: "Contact deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete contact"
        });
    }
});

module.exports = router;