async function startCall(page, contactName, callType = "video") {
    console.log(`📞 Searching for ${contactName}...`);
    await page.waitForSelector("div[title='Search input textbox']");
    await page.click("div[title='Search input textbox']");
    await page.keyboard.type(contactName);
    await page.waitForTimeout(2000);

    await page.keyboard.press("Enter");

    console.log(`📡 Initiating ${callType} call...`);
    if (callType === "video") {
        await page.click("span[data-icon='video-call']");
    } else {
        await page.click("span[data-icon='voice-call']");
    }

    console.log(`🎥 ${callType} call started!`);
}

module.exports = { startCall };