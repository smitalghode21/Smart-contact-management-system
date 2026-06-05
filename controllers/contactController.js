const Contact = require("../models/Contact");

// @route  GET /api/contacts
// @desc   Get all contacts of logged-in user
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({ user_id: req.user.id });
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  POST /api/contacts
// @desc   Create a new contact
const createContact = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const contact = await Contact.create({
      user_id: req.user.id, // link contact to logged-in user
      name,
      email,
      phone,
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  GET /api/contacts/:id
// @desc   Get a single contact by ID
const getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    // Only owner can view their contact
    if (contact.user_id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.status(200).json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  PUT /api/contacts/:id
// @desc   Update a contact
const updateContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    // Only owner can update
    if (contact.user_id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // return updated document
    );

    res.status(200).json(updatedContact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route  DELETE /api/contacts/:id
// @desc   Delete a contact
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    // Only owner can delete
    if (contact.user_id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Contact deleted successfully ✅" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getContacts,
  createContact,
  getContact,
  updateContact,
  deleteContact,
};
