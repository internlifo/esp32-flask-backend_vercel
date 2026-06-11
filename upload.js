// A global placeholder variable to store the image in temporary server memory
let latestImageBase64 = "";
let lastUploadTime = "No images received yet";

export default function handler(req, res) {
  // Enable CORS handling so your web browser can query the data securely
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 📥 1. Handle incoming ESP32 data packet streams
  if (req.method === 'POST') {
    const { image } = req.body;
    if (!image) {
      return res.status(400).json({ error: "Missing image payload string" });
    }

    latestImageBase64 = image;
    lastUploadTime = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }) + " (IST)";
    
    return res.status(200).json({ status: "SUCCESS", message: "Image cached in memory!" });
  }

  // 🖥️ 2. Handle browser views when you look at the dashboard link
  if (req.method === 'GET') {
    if (!latestImageBase64) {
      return res.send(`
        <style>body{font-family:sans-serif; background:#0f172a; color:#fff; text-align:center; padding-top:100px;}</style>
        <h1>📡 Vercel Receiver Hub</h1>
        <p>Standing by... Send an image from your PC/ESP32 pipeline to see it display here!</p>
      `);
    }

    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>ESP32 Vercel Viewer</title>
        <style>
          body { font-family: 'Segoe UI', sans-serif; background: #0f172a; color: #f8fafc; text-align: center; padding: 20px; }
          .card { background: #1e293b; max-width: 600px; margin: 30px auto; padding: 20px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.3); }
          img { max-width: 100%; border-radius: 8px; border: 3px solid #10b981; margin-top: 15px; }
          .timestamp { color: #10b981; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>📡 Live Vercel Dashboard</h1>
        <div class="card">
          <h3>Latest Received Image Asset:</h3>
          <p>Uploaded on: <span class="timestamp">${lastUploadTime}</span></p>
          <img src="data:image/jpeg;base64,${latestImageBase64}" alt="ESP32 Visual" />
        </div>
      </body>
      </html>
    `);
  }

  return res.status(405).json({ error: "Method not allowed" });
}