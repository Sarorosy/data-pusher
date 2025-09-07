const { Destination, Log } = require("../models");
const axios = require("axios");

// Simple in-memory queue
const jobQueue = [];

let isProcessing = false;

// Add a job to the queue
function add(job) {
  jobQueue.push(job);
  processQueue();
}

// Process jobs one by one
async function processQueue() {
  if (isProcessing) return;
  isProcessing = true;

  while (jobQueue.length > 0) {
    const job = jobQueue.shift();
    await processJob(job);
  }

  isProcessing = false;
}

// Process a single job
async function processJob(job) {
  const { account_id, event_id, payload } = job;

  if (!account_id || !event_id || !payload) {
    console.error("Missing required data in queue job");
    return;
  }

  try {
    const destinations = await Destination.findAll({ where: { account_id } });

    if (!destinations || destinations.length === 0) {
      console.log(`No destinations found for account_id=${account_id}`);
      return;
    }

    for (const dest of destinations) {
      try {
        await axios({
          url: dest.url,
          method: dest.http_method.toLowerCase(),
          headers: JSON.parse(dest.headers || "{}"),
          data: payload,
          timeout: 10000
        });

        await Log.create({
          event_id,
          account_id,
          destination_id: dest.destination_id,
          received_data: payload,
          status: "success",
          received_timestamp: new Date()
        });

        console.log(`Data sent successfully to ${dest.url}`);
      } catch (err) {
        console.error(`Failed to send to ${dest.url}: ${err.message}`);

        await Log.create({
          event_id,
          account_id,
          destination_id: dest.destination_id,
          received_data: payload,
          status: "failed",
          received_timestamp: new Date()
        });
      }
    }
  } catch (err) {
    console.error("Error processing queue job:", err);
  }
}

module.exports = { add };
