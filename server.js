const http = require("http");
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");

const PORT = 5000;
const HOST = "0.0.0.0";

const mimeTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ejlinnovationsllc@gmail.com",
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => { body += chunk.toString(); });
    req.on("end", () => {
      try { resolve(JSON.parse(body)); }
      catch (e) { reject(e); }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "POST" && req.url === "/contact") {
    try {
      const body = await parseBody(req);
      const { name, email, subject, message } = body;

      if (!name || !email || !message) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, error: "Missing required fields." }));
        return;
      }

      const mailOptions = {
        from: `"KKOO App Contact" <ejlinnovationsllc@gmail.com>`,
        to: "ejlinnovationsllc@gmail.com",
        replyTo: email,
        subject: `[KKOO Contact] ${subject || "New Message"}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 30px; border-radius: 8px;">
            <div style="background: #1a7a47; padding: 20px; border-radius: 6px 6px 0 0; text-align: center;">
              <h2 style="color: #fff; margin: 0; font-size: 1.4rem;">KKOO App — New Contact Message</h2>
            </div>
            <div style="background: #fff; padding: 30px; border-radius: 0 0 6px 6px; border: 1px solid #e5e7eb;">
              <table style="width:100%; border-collapse: collapse;">
                <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #666; width: 120px;"><strong>From:</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0;">${name}</td></tr>
                <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Email:</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0;"><a href="mailto:${email}">${email}</a></td></tr>
                <tr><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #666;"><strong>Subject:</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0;">${subject || "—"}</td></tr>
              </table>
              <div style="margin-top: 20px;">
                <strong style="color: #333;">Message:</strong>
                <div style="background: #f8f9fa; border-left: 4px solid #2ecc71; padding: 16px; margin-top: 10px; border-radius: 4px; color: #333; line-height: 1.6; white-space: pre-wrap;">${message}</div>
              </div>
            </div>
            <p style="text-align: center; color: #999; font-size: 0.8rem; margin-top: 20px;">This message was sent via the KKOO App website contact form.</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true }));
    } catch (err) {
      console.error("Email error:", err.message);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: false, error: "Failed to send email." }));
    }
    return;
  }

  let filePath = path.join(__dirname, req.url === "/" ? "index.html" : req.url);
  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
      } else {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("500 Internal Server Error");
      }
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
