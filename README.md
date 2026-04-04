# Timoro Talent SaaS - Backend API

This repository contains the scalable Backend infrastructure for the **Timoro** platform, designed for high concurrency in the Cloud (Oracle Cloud - Ampere A1). The architecture is built under the modular MVC monolithic pattern, enforcing strict compliance with Data Protection Laws (GDPR/LGPD).

## 🛠 Tech Stack
- **Engine:** Node.js + Express.js
- **Relational Database:** PostgreSQL + ORM (Sequelize)
- **In-Memory Cache:** Redis
- **Security & Auth:** JsonWebToken (Access & Refresh Tokens) natively bound via HTTP-Only Cookies (Shielded against XSS theft).
- **AI & Multimodal Vision:** Google GenAI SDK (`gemini-2.5-flash`)
- **Payment Gateway:** Asaas (Smart Billing B2B and B2C via Webhooks)

## 🌟 Key Features
1. **Facial KYC Verification (Anti-Spoofing):**
   Uses Google LLaVA/Gemini Intelligence in-memory (RAM buffer) to compare Selfies with IDs (National ID/Driver's License), extracting SSN/CPFs and ensuring age > 18. Strictly shielded processing in the backend via **Multer**, ensuring that photos never touch a hard drive, preventing identity theft and photoshop tampering.
2. **AI-Powered Automated Screening (B2B):**
   Generates a background ranking of every CV sent for dozens of jobs, assigning an `ai_score` to help recruiters close selections with top speed.
3. **Instant PDF Resumes Download (OnTheFly):**
   Uses Node.js "File Streams" to render a clean resume design in the exact millisecond of the download request without storing temporary files.
4. **DDoS and DoS Protection:**
   Express-Rate-Limit blocking request loops coupled with Helmet package and Strict Joi Data parsing/validation across all endpoints.

## 🚀 Getting Started (Local/Dev Environment)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup Redis and PostgreSQL:**
   Note: The system requires a native Redis instance running to accelerate (`Cache-hit`) massive CV search requests on the HR feeds.

3. **Database Injection (Mandatory!):**
   Run the scripts below. The API strictly requires the presence of tables and the injection of the Pricing Engine (Plans Seeders) to boot properly:
   ```bash
   npx sequelize-cli db:migrate
   npx sequelize-cli db:seed:all
   ```

4. **Start the Server:**
   ```bash
   npm run dev
   ```

## 🔒 Mandatory Environment Variables (.env)
To boot locally or in Oracle OCI, carefully populate the `.env` file:
- `DATABASE_URL` (PostgreSQL Connection String)
- `REDIS_URL` (Cache Connection)
- `GEMINI_API_KEY` (Google AI Studio Supervised Key)
- `ASAAS_API_KEY` (Asaas V3 Sandbox/Production Token)
- `JWT_SECRET` and `JWT_REFRESH_SECRET` (Highly secure cryptographic login keys).

---
*Designed as a highly scalable and profitable MVP. Crafted with modular mastery.*
