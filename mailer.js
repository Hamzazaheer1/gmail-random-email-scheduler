const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");
const cron = require("node-cron");

const SCOPES = ["https://www.googleapis.com/auth/gmail.send"];
const TOKEN_PATH = "token.json";

// Set to true to schedule a test email 2-3 minutes from now
const TEST_MODE = true;

// ---------------- AUTH ----------------
async function authorize() {
  const credentials = JSON.parse(fs.readFileSync("credentials.json"));
  const { client_secret, client_id, redirect_uris } = credentials.installed;

  const oAuth2Client = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );

  if (fs.existsSync(TOKEN_PATH)) {
    oAuth2Client.setCredentials(JSON.parse(fs.readFileSync(TOKEN_PATH)));
    return oAuth2Client;
  }

  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
  });

  console.log("Authorize this app by visiting:", authUrl);
  const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const code = await new Promise((resolve) =>
    readline.question("Enter the code here: ", resolve)
  );
  readline.close();

  const { tokens } = await oAuth2Client.getToken(code);
  oAuth2Client.setCredentials(tokens);
  fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens));

  return oAuth2Client;
}

// ---------------- SEND EMAIL ----------------
async function sendEmail(auth, isTest = false) {
  const gmail = google.gmail({ version: "v1", auth });

  const subject = isTest ? "🧪 TEST: Random Daily Email" : "Random Daily Email";
  const body = isTest
    ? "This is a TEST email to verify the email sending functionality works correctly."
    : "This email was sent at a random time today.";

  const message = [
    "To: recipient@example.com",
    `Subject: ${subject}`,
    "",
    body,
  ].join("\n");

  const encodedMessage = Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  await gmail.users.messages.send({
    userId: "me",
    requestBody: { raw: encodedMessage },
  });

  console.log(`Email sent at ${new Date().toLocaleTimeString()}`);
}

// ---------------- RANDOM TIMES ----------------
function generateRandomTimes() {
  const start = 9 * 3600; // 09:00
  const end = 18 * 3600; // 18:00

  const times = new Set();
  while (times.size < 4) {
    const rand = Math.floor(Math.random() * (end - start)) + start;
    times.add(rand);
  }

  return [...times].sort((a, b) => a - b);
}

// ---------------- TEST EMAIL SCHEDULER ----------------
async function scheduleTestEmail(auth) {
  // Schedule email 2-3 minutes from now (random between 2-3 mins)
  const minutesFromNow = 2 + Math.random(); // 2.0 to 3.0 minutes
  const milliseconds = Math.floor(minutesFromNow * 60 * 1000);
  const testTime = new Date(Date.now() + milliseconds);

  console.log(
    `\n🧪 TEST MODE: Scheduling test email in ${minutesFromNow.toFixed(
      1
    )} minutes`
  );
  console.log(
    `   Test email will be sent at: ${testTime.toLocaleTimeString()}\n`
  );

  setTimeout(async () => {
    try {
      console.log("🧪 Sending test email now...");
      await sendEmail(auth, true);
      console.log("✅ Test email sent successfully!");
    } catch (error) {
      console.error("❌ Test email failed:", error.message);
    }
  }, milliseconds);
}

// ---------------- DAILY SCHEDULER ----------------
async function scheduleDay() {
  const auth = await authorize();
  const times = generateRandomTimes();

  console.log(
    "Today's email times:",
    times.map((t) => {
      const h = String(Math.floor(t / 3600)).padStart(2, "0");
      const m = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
      const s = String(t % 60).padStart(2, "0");
      return `${h}:${m}:${s}`;
    })
  );

  times.forEach((seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    cron.schedule(`${s} ${m} ${h} * * *`, () => {
      sendEmail(auth);
    });
  });
}

// ---------------- MAIN EXECUTION ----------------
(async () => {
  const auth = await authorize();

  if (TEST_MODE) {
    console.log("⚠️  TEST MODE ENABLED - Regular scheduling disabled");
    await scheduleTestEmail(auth);
  } else {
    // Run once on startup
    scheduleDay();

    // Regenerate schedule every day at midnight
    cron.schedule("1 0 * * *", scheduleDay);
  }
})();
