const kafka = require("./client");

const admin = kafka.admin();

async function run() {
  await admin.connect();
  console.log("Admin connected");

  await admin.createTopics({
    topics: [
      {
        topic: "rider-updates",
        numPartitions: 2,
        replicationFactor: 1,
      },
    ],
  });

  console.log("Topic created");
  await admin.disconnect();
}

run();
