const puppeteer = require("puppeteer");
const { startCall } = require("./callHandler");

(async () => {
    console.log("🚀 Launching WhatsApp Web...");
    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: null,
        args: ["--start-maximized"]
    });

    const page = await browser.newPage();
    await page.goto("https://web.whatsapp.com");

    console.log("📷 Please scan the QR code in the opened browser window...");
    await page.waitForSelector("._2UwZ_"); // Wait until main UI loads

    console.log("✅ Logged in successfully!");
    await startCall(page, "Contact Name", "video"); // change to "voice" for audio call
})();