const kafka = require("./client");

async function init() {
  const producer = kafka.producer();
  console.log("connecting producer...");
  await producer.connect();
  console.log("producer connected successfully");

  await producer.send({
    topic: "rider-updated",
    messages: [
      {
        key: "location-updates",
        value: JSON.stringify({
          name: "Tony Stark",
          location: "south",
        }),
      },
    ],
  });

  await producer.disconnect();
}

init();
