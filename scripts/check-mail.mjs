// Checks the contact form's SMTP settings without starting the site.
//   node --env-file=.env.local scripts/check-mail.mjs          verify login only
//   node --env-file=.env.local scripts/check-mail.mjs --send   also send one test message to EMAIL_TO
import nodemailer from "nodemailer"

const { EMAIL_HOST, EMAIL_PORT, EMAIL_SECURE, EMAIL_USER, EMAIL_PASS, EMAIL_TO } = process.env
const missing = ["EMAIL_USER", "EMAIL_PASS"].filter((k) => !process.env[k])
if (missing.length) {
  console.error(`Missing ${missing.join(", ")}. Add them to .env.local (and to the host's env for production).`)
  process.exit(1)
}

const host = EMAIL_HOST ?? "smtp.hostinger.com"
const port = Number(EMAIL_PORT ?? 465)
const transporter = nodemailer.createTransport({
  host,
  port,
  secure: EMAIL_SECURE !== "false",
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
})

try {
  await transporter.verify()
  console.log(`SMTP login OK (${host}:${port}).`)
} catch (error) {
  console.error(`SMTP login failed (${host}:${port}): ${error.message}`)
  process.exit(1)
}

if (process.argv.includes("--send")) {
  const to = EMAIL_TO ?? EMAIL_USER
  const info = await transporter.sendMail({
    from: EMAIL_USER,
    to,
    subject: "Portfolio contact form: test",
    text: "If this arrived, the contact form can deliver mail.",
  })
  console.log(`Test message accepted for ${to} (${info.messageId}).`)
}
