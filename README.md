# UI/UX A/B Testing Analytics Dashboard 📊

An end-to-end full-stack data analytics dashboard built to evaluate the performance of a UI redesign. This project processes nearly 300,000 rows of user session data from a MySQL database and visualizes the conversion metrics in a modern, real-time interface.

## 🚀 Tech Stack
* **Frontend:** Next.js, React, Tailwind CSS, Recharts, Lucide React
* **Backend:** Next.js API Routes (RESTful API)
* **Database:** MySQL (via XAMPP)
* **Data Processing:** SQL (Data cleaning, aggregation, and analysis)

## 💡 Key Findings
Analyzed **294,478** unique user sessions to determine if the new landing page UI increased conversion rates.
* **Control Group (Old UI):** 12.04% Conversion Rate
* **Treatment Group (New UI):** 11.88% Conversion Rate
* **Conclusion:** Contrary to expectations, the legacy design outperformed the modern redesign. The data-driven recommendation was to **halt the deployment** of the new UI and re-evaluate the cognitive load and user friction it introduced.

## ⚙️ Project Highlights
1. **Data Engineering:** Used MySQL command-line for bulk importing massive CSV datasets (`LOAD DATA INFILE`), bypassing standard memory limits.
2. **Data Cleaning:** Wrote SQL scripts to remove duplicate entries and mismatched control/treatment group data to ensure zero experimental bias.
3. **API Integration:** Built a custom Next.js API route to fetch aggregated metrics directly from the MySQL database.
4. **Data Visualization:** Designed a dark-mode, industrial-grade dashboard using Tailwind CSS and Recharts to present actionable insights to stakeholders.
