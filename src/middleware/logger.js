const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";

async function Log(stack, level, packageName, message) {
  const validStacks = ["backend", "frontend"];
  const validLevels = ["debug", "info", "warn", "error", "fatal"];

  if (!validStacks.includes(stack.toLowerCase())) {
    console.error(`Invalid stack value: ${stack}`);
    return;
  }
  if (!validLevels.includes(level.toLowerCase())) {
    console.error(`Invalid level value: ${level}`);
    return;
  }
  if (typeof packageName !== "string" || typeof message !== "string") {
    console.error("Package and message must be strings");
    return;
  }

  const payload = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: packageName.toLowerCase(),
    message,
  };

  try {
    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error(`Failed to send log: ${response.statusText}`);
    }
  } catch (error) {
    console.error("Error sending log:", error);
  }
}

export default Log;
