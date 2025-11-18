const express = require("express");
const router = express.Router();
const {
    getContact,
    createContact,
    getSingleContact,
    updateContact,
    deleteContact,
} = require("../controllers/contactController");

// /api/contacts
router.route("/")
    .get(getContact)   // Get all contacts
    .post(createContact); // Create new contact

// /api/contacts/:id
router.route("/:id")
    .get(getSingleContact) // Get single contact
    .put(updateContact)    // Update contact
    .delete(deleteContact); // Delete contact

module.exports = router;
