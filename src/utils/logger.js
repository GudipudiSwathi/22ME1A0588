
const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";


const LOG_CONFIG = {
  enabled: true,
  batchSize: 10,
  flushInterval: 5000,
  retryAttempts: 3,
  retryDelay: 1000
};


let logQueue = [];
let isProcessing = false;


const VALID_STACKS = ["backend", "frontend"];
const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];
const VALID_PACKAGES = [
  "handler", "db", "api", "auth", "validation", "generation", 
  "middleware", "component", "service", "utils", "routing", "ui"
];


async function Log(stack, level, packageName, message, metadata = {}) {

  if (!VALID_STACKS.includes(stack.toLowerCase())) {
    console.error(`Invalid stack: ${stack}. Must be: ${VALID_STACKS.join(', ')}`);
    return;
  }
  
  if (!VALID_LEVELS.includes(level.toLowerCase())) {
    console.error(`Invalid level: ${level}. Must be: ${VALID_LEVELS.join(', ')}`);
    return;
  }

  const logEntry = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: packageName.toLowerCase(),
    message,
    timestamp: new Date().toISOString(),
    metadata,
    sessionId: getSessionId(),
    userAgent: navigator.userAgent,
    url: window.location.href
  };

  logQueue.push(logEntry);
  
  if (logQueue.length >= LOG_CONFIG.batchSize) {
    await processLogQueue();
  }
}


async function processLogQueue() {
  if (isProcessing || logQueue.length === 0) return;
  
  isProcessing = true;
  const logsToSend = [...logQueue];
  logQueue = [];

  try {
    await sendLogsWithRetry(logsToSend);
  } catch (error) {
    console.error("Failed to send logs:", error);
    logQueue.unshift(...logsToSend);
  } finally {
    isProcessing = false;
  }
}


async function sendLogsWithRetry(logs, attempt = 1) {
  try {
    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ logs }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    if (attempt < LOG_CONFIG.retryAttempts) {
      await new Promise(resolve => setTimeout(resolve, LOG_CONFIG.retryDelay * attempt));
      return sendLogsWithRetry(logs, attempt + 1);
    }
    throw error;
  }
}


function getSessionId() {
  let sessionId = sessionStorage.getItem('logSessionId');
  if (!sessionId) {
    sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    sessionStorage.setItem('logSessionId', sessionId);
  }
  return sessionId;
}


setInterval(() => {
  if (logQueue.length > 0) {
    processLogQueue();
  }
}, LOG_CONFIG.flushInterval);

window.addEventListener('beforeunload', () => {
  if (logQueue.length > 0) {
    navigator.sendBeacon(LOG_API_URL, JSON.stringify({ logs: logQueue }));
  }
});

const Logger = {
  debug: (packageName, message, metadata) => Log("frontend", "debug", packageName, message, metadata),
  info: (packageName, message, metadata) => Log("frontend", "info", packageName, message, metadata),
  warn: (packageName, message, metadata) => Log("frontend", "warn", packageName, message, metadata),
  error: (packageName, message, metadata) => Log("frontend", "error", packageName, message, metadata),
  fatal: (packageName, message, metadata) => Log("frontend", "fatal", packageName, message, metadata),
  

  performance: (packageName, operation, duration, metadata = {}) => {
    Logger.info(packageName, `Performance: ${operation} took ${duration}ms`, {
      ...metadata,
      duration,
      operation,
      type: 'performance'
    });
  },
  
  errorWithStack: (packageName, error, context = {}) => {
    Logger.error(packageName, error.message, {
      ...context,
      stack: error.stack,
      type: 'exception'
    });
  }
};

export default Logger;
export { Log };
