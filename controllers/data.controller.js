const { Account, Destination, Log } = require("../models");
const crypto = require("crypto");
const axios = require("axios");
const dataQueue = require("../queue/dataQueue");

exports.receiveData = async (req, res) => {
  try {
    const token = req.header("CL-X-TOKEN");
    const event_id = req.header("CL-X-EVENT-ID");
    const payload = req.body;

    if (!token || !event_id) {
      return res.status(400).json({ success: false, message: "Missing required headers" });
    }

    // Find the account based on app_secret_token
    const account = await Account.findOne({ where: { app_secret_token: token } });
    if (!account) {
      return res.status(401).json({ success: false, message: "Invalid token" });
    }

    // Validate unique event_id
    const existingLog = await Log.findOne({ where: { event_id } });
    if (existingLog) {
      return res.status(400).json({ success: false, message: "Duplicate event_id" });
    }

    // Queue the job for async processing
    await dataQueue.add({
      account_id: account.account_id,
      event_id,
      payload
    });

    res.json({ success: true, message: "Data received" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error: " + err });
  }
};
