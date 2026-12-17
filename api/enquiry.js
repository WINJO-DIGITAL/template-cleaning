/*
 * POST /api/enquiry  — cleaning estimate enquiry handler (Vercel Serverless Function)
 *
 * Zero dependencies: uses Node's built-in fetch to send via Resend.
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY     Resend API key.                      If missing → demo mode.
 *   ENQUIRY_TO_EMAIL   Inbox that receives enquiries.       If missing → demo mode.
 *   ENQUIRY_FROM_EMAIL Optional sender, e.g. "BrightCoast Cleaning <website@yourdomain.co.uk>".
 *                      The domain must be verified in Resend. Defaults to "Website Enquiry <beth.t@example.com>".
 *
 * Demo mode returns HTTP 200 { ok: true, mode: "demo" } and sends nothing.
 */

var MAX = { name: 100, phone: 40, email: 150, postcode: 12, notes: 2000, text: 200, summary: 4000 };

function clean(v, max) {
  if (v == null) return "";
  return String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max || MAX.text);
}

function esc(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function parseBody(req) {
  var b = req.body;
  if (b == null) return {};
  if (typeof b === "string") {
    try { return JSON.parse(b); } catch (e) {
      // Fall back to form-encoded bodies
      var out = {};
      new URLSearchParams(b).forEach(function (v, k) { out[k] = v; });
      return out;
    }
  }
  if (Buffer.isBuffer(b)) { try { return JSON.parse(b.toString("utf8")); } catch (e) { return {}; } }
  return typeof b === "object" ? b : {};
}

function row(label, value) {
  if (!value) return "";
  return '<tr><td style="padding:8px 12px;border-bottom:1px solid #D6EAEA;color:#4A6565;width:150px;vertical-align:top">' + esc(label) +
    '</td><td style="padding:8px 12px;border-bottom:1px solid #D6EAEA;color:#0F2929;font-weight:600">' + esc(value).replace(/\n/g, "<br>") + "</td></tr>";
}

function buildEmail(d) {
  var addons = Array.isArray(d.addons) ? d.addons.map(function (a) { return clean(a, 80); }).filter(Boolean).join(", ") : clean(d.addons);
  var html = '<div style="font-family:Arial,Helvetica,sans-serif;background:#F0FAFA;padding:24px">' +
    '<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #D6EAEA">' +
    '<div style="background:#0D7A7A;color:#fff;padding:18px 22px"><h1 style="margin:0;font-size:20px">New cleaning estimate request</h1></div>' +
    '<table style="width:100%;border-collapse:collapse;font-size:15px">' +
    row("Name", d.name) + row("Phone", d.phone) + row("Email", d.email) + row("Postcode", d.postcode) +
    row("Clean type", d.cleanType) + row("Bedrooms", d.bedrooms) + row("Bathrooms", d.bathrooms) +
    row("Extras", addons || "None") + row("Preferred day", d.day + (d.time ? " (" + d.time + ")" : "")) +
    row("Guide estimate", d.estimate) + row("Notes", d.notes) +
    "</table>" +
    '<p style="padding:14px 22px;margin:0;color:#4A6565;font-size:13px">Guide estimates use the website\'s example rates. Confirm the final price before booking.</p>' +
    "</div></div>";
  var text = [
    "New cleaning estimate request", "",
    "Name: " + d.name, "Phone: " + d.phone, "Email: " + (d.email || "-"), "Postcode: " + d.postcode,
    "Clean type: " + d.cleanType, "Bedrooms: " + d.bedrooms, "Bathrooms: " + d.bathrooms,
    "Extras: " + (addons || "None"), "Preferred day: " + d.day + (d.time ? " (" + d.time + ")" : ""),
    "Guide estimate: " + d.estimate, "Notes: " + (d.notes || "-")
  ].join("\n");
  return { html: html, text: text };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  var body = parseBody(req);

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(body._hp)) {
    return res.status(200).json({ ok: true, mode: "ignored" });
  }

  var d = {
    name: clean(body.name, MAX.name),
    phone: clean(body.phone, MAX.phone),
    email: clean(body.email, MAX.email),
    postcode: clean(body.postcode, MAX.postcode).toUpperCase(),
    notes: clean(body.notes, MAX.notes),
    cleanType: clean(body.cleanType),
    bedrooms: clean(body.bedrooms, 4),
    bathrooms: clean(body.bathrooms, 4),
    addons: Array.isArray(body.addons) ? body.addons.slice(0, 20) : clean(body.addons),
    day: clean(body.day, 40),
    time: clean(body.time, 40),
    estimate: clean(body.estimate, 60)
  };

  var errors = [];
  if (!d.name) errors.push("name");
  if (!d.phone || d.phone.replace(/\D/g, "").length < 7) errors.push("phone");
  if (!d.postcode) errors.push("postcode");
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.push("email");
  if (errors.length) {
    return res.status(400).json({ ok: false, error: "Please check: " + errors.join(", "), fields: errors });
  }

  var apiKey = process.env.RESEND_API_KEY;
  var to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(200).json({
      ok: true,
      mode: "demo",
      message: "Demo mode: RESEND_API_KEY or ENQUIRY_TO_EMAIL is not set, so no email was sent."
    });
  }

  var mail = buildEmail(d);
  var payload = {
    from: process.env.ENQUIRY_FROM_EMAIL || "Website Enquiry <beth.t@example.com>",
    to: to.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
    subject: "New estimate request from " + d.name + " (" + d.postcode + ")",
    html: mail.html,
    text: mail.text
  };
  if (d.email) payload.reply_to = d.email;

  try {
    var r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    var data = await r.json().catch(function () { return {}; });
    if (!r.ok) {
      console.error("[enquiry] Resend error", r.status, data && data.message);
      return res.status(502).json({ ok: false, error: "Email could not be sent" });
    }
    return res.status(200).json({ ok: true, mode: "sent", id: data && data.id });
  } catch (e) {
    console.error("[enquiry] send failed", e && e.message);
    return res.status(502).json({ ok: false, error: "Email could not be sent" });
  }
};
