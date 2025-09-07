const { Log } = require("../models");

exports.getLogs = async (req, res) => {
  try {
    const logs = await Log.findAll({
      order: [["received_timestamp", "DESC"]]
    });
    res.json({ success: true, logs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};
