const { Destination, AccountMember } = require("../models");

// Create Destination (Admin only)
exports.createDestination = async (req, res) => {
  try {
    const { url, method, headers } = req.body;

    if (!url || !method || !headers) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    console.log("req.user", req.user.dataValues.user_id)

    const accountMember = await AccountMember.findOne({
      where: { user_id: req.user.dataValues.user_id }
    });

    if (!accountMember) {
      return res.status(400).json({ success: false, message: "User is not linked to any account" });
    }

    const account_id = accountMember.account_id;

    const destination = await Destination.create({
      account_id,
      url,
      http_method: method,
      headers: JSON.stringify(headers),
      created_by: req.user.dataValues.user_id,
      updated_by: req.user.dataValues.user_id
    });

    res.json({ success: true, destination });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};

// Get Destinations (Admin & Normal)
exports.getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.findAll();
    res.json({ success: true, destinations });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};

// Update Destination (Admin & Normal)
exports.updateDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const { url, method, headers } = req.body;

    const destination = await Destination.findByPk(id);
    if (!destination) return res.status(404).json({ success: false, message: "Destination not found" });

    destination.url = url || destination.url;
    destination.method = method || destination.method;
    if (headers) destination.headers = JSON.stringify(headers);
    destination.updated_by = req.user.user_id;

    await destination.save();
    res.json({ success: true, destination });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};

// Delete Destination (Admin only)
exports.deleteDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const destination = await Destination.findByPk(id);
    if (!destination) return res.status(404).json({ success: false, message: "Destination not found" });

    await destination.destroy();
    res.json({ success: true, message: "Destination deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};


exports.getDestinationsByAccountId = async (req, res) => {
  try {
    const { account_id } = req.params;

    if (!account_id) {
      return res.status(400).json({
        success: false,
        message: "Account ID is required",
      });
    }

    const destinations = await Destination.findAll({
      where: { account_id },
    });

    if (!destinations || destinations.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No destinations found for this account",
      });
    }

    res.json({
      success: true,
      data: destinations,
    });
  } catch (err) {
    console.error("Error fetching destinations by account_id:", err);
    res.status(500).json({
      success: false,
      message: "Server error: " + err.message,
    });
  }
};