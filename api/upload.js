export default function handler(req, res) {
  // Setup unified CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 📥 Ingestion block processing the incoming ESP32 data packet stream
  if (req.method === 'POST') {
    const { image, filename } = req.body;
    
    if (!image) {
      console.log("⚠️ Received an empty or missing payload packet.");
      return res.status(400).json({ error: "Missing image string" });
    }
    
    // Capture and log internal payload diagnostics right to the cloud console
    console.log("=========================================");
    console.log(`📸 SUCCESS: New Image Packet Caught!`);
    console.log(`📂 Apparent Filename: ${filename || 'pc_uploaded_image.jpg'}`);
    console.log(`📊 Raw Base64 Packet String Size: ${image.length} characters`);
    console.log(`🔍 Preview snippet: ${image.substring(0, 60)}...`);
    console.log("=========================================");

    // Return a direct JSON success packet right back to the hardware link
    return res.status(200).json({ 
      status: "SUCCESS", 
      message: "Vercel successfully parsed the image data stream!",
      receivedBytes: image.length 
    });
  }

  // Fallback diagnostic page for browser GET requests
  if (req.method === 'GET') {
    return res.send(`
      <style>body{font-family:sans-serif; background:#0f172a; color:#fff; text-align:center; padding-top:100px;}</style>
      <h1>📡 Vercel Serverless Endpoint Active</h1>
      <p style="color:#10b981; font-weight:bold;">🚀 Ready and waiting for your ESP32 pipeline stream!</p>
      <p style="color:#94a3b8; font-size:14px;">(Note: Serverless environments process streams instantly without caching data in static memory layout variables.)</p>
    `);
  }

  return res.status(405).json({ error: "Method not allowed" });
}
