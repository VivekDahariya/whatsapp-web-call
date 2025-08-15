# 📞 WhatsApp Web Call Project

A project that automates **initiating and managing calls in WhatsApp Web** using browser automation.  
Built with **Node.js** + **Puppeteer** (or Playwright) and designed for educational purposes.

## 🚀 Features

- Open WhatsApp Web automatically in a browser
- Login via QR code
- Initiate voice/video calls to specific contacts
- Handle incoming calls (auto accept/reject)
- Works cross-platform (Windows, Mac, Linux)
- Modular & easy-to-extend codebase

## 📂 Project Structure

```
whatsapp-web-call/
├── src/
│   ├── index.js          # Entry point
│   ├── callHandler.js    # Call automation logic
│   ├── ui.js             # UI and interaction
│   └── utils.js          # Helper functions
├── assets/               # Project images/icons
├── package.json          # Dependencies
└── README.md             # Documentation
```

## 🛠️ Installation & Setup

1. **Clone the Repository**
```bash
git clone https://github.com/your-username/whatsapp-web-call.git
cd whatsapp-web-call
```

2. **Install Dependencies**
```bash
npm install
```

3. **Run the Project**
```bash
npm start
```

4. **Scan QR Code**
- A browser will open with WhatsApp Web.
- Scan the QR code with your mobile WhatsApp app.

## ⚙️ How It Works

1. Uses **Puppeteer** to control a Chromium browser.
2. Opens WhatsApp Web and waits for QR code authentication.
3. Navigates to the chat/contact you specify.
4. Clicks the **call** or **video call** button.
5. Handles call states (ringing, connected, ended).

## 🛡️ Disclaimer

> This project is for **educational purposes only**.  
> Automating WhatsApp Web may violate WhatsApp's terms of service.  
> Use responsibly and at your own risk.

## 📜 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## 📬 Contact

**Author:** Vivek Dahariya  
📧 Email: vivekdahariya1312@gmail.com  
🔗 LinkedIn: [linkedin.com/in/vivekdahariya2004](https://linkedin.com/in/vivekdahariya2004)
