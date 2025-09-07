const { Log } = require("../models");
const crypto = require("crypto");

const logger = async ({ account_id = null, destination_id = null, data = {}, status = "success" }) => {
  await Log.create({
    event_id: crypto.randomBytes(8).toString("hex"),
    account_id,
    destination_id,
    received_data: data,
    status,
    received_timestamp: new Date()
  });
};

module.exports = logger;
