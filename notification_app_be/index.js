const Log = require("../logging_middleware");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcDE4NzVAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjMwNSwiaWF0IjoxNzc3NzAxNDA1LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiM2Q0NTk3YjYtODc5Mi00YWUyLWI3NWEtYTdkMWZjMTIyZjNmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicHJha2hhciBwYW50Iiwic3ViIjoiOGZjOGMyMGItM2FlMS00ZmRiLTk1NzgtNWQ5NTQ1MWRhYWNiIn0sImVtYWlsIjoicHAxODc1QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoicHJha2hhciBwYW50Iiwicm9sbE5vIjoicmEyMzExMDU2MDEwMTU3IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiOGZjOGMyMGItM2FlMS00ZmRiLTk1NzgtNWQ5NTQ1MWRhYWNiIiwiY2xpZW50U2VjcmV0IjoiRWthaGZ0WWZqUHFTVHFodSJ9.G9nm3Grv5z7U82GsF4kkqxdQxYLrBHiN9FxPxsdGjNI";

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

async function getNotifications() {
  await Log("frontend", "info", "api", "fetching notifications");

  const response = await fetch("http://20.207.122.201/evaluation-service/notifications", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await response.json();

  await Log("frontend", "info", "api", "notifications fetched");

  return data.notifications || [];
}

function sortNotifications(notifications) {
  return notifications
    .sort((a, b) => {
      const weightDiff = weights[b.Type] - weights[a.Type];

      if (weightDiff !== 0) {
        return weightDiff;
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);
}

async function main() {
  try {
    await Log("frontend", "info", "component", "stage 1 started");

    const notifications = await getNotifications();

    await Log("frontend", "info", "state", "ranking notifications");

    const topNotifications = sortNotifications(notifications);

    await Log("frontend", "info", "state", "top notifications generated");

    console.log("\nTop 10 Priority Notifications\n");

    topNotifications.forEach((item, index) => {
      console.log(`${index + 1}. [${item.Type}] ${item.Message} - ${item.Timestamp}`);
    });
  } catch (error) {
    console.log(error);
  }
}

main();