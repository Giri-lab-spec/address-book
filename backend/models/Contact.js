const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    mobile: {
        type: String,
        required: true
    },

    email: {
        type: String
    },

    address: {
        type: String
    },

    organization: {
        type: String
    },

    category: {
        type: String,
        enum: ["Personal", "Professional", "Family", "Friends"],
        default: "Personal"
    },

    notes: {
        type: String
    }

}, { timestamps: true });

module.exports = mongoose.model("Contact", contactSchema);