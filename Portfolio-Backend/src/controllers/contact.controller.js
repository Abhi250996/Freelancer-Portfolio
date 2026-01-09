const Contact = require("../models/Contact");

exports.createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if ((!name, !email, !message)) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const contact = await Contact.create({ name, email, message });

    return res.status(201).json({
      success: true,
      message: "Message Sent Successfully",
      data: contact,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
