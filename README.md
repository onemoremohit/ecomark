# EcoMark — Industrial Carbon Transparency Platform

🌐 **Live Deployment:** [https://ecomark-carbon-registry.web.app](https://ecomark-carbon-registry.web.app)

Welcome to **EcoMark**, an investor-ready, compliance-grade carbon transparency platform engineered for the **2026–2031 net-zero trade transition**. It implements verifiable carbon accounting aligned with **IPCC AR5**, **ISO 14064-1**, **SEBI BRSR**, **BEE PAT**, **India CCTS**, and **EU CBAM / Digital Product Passports (DPP)** — running entirely in the browser with full `localStorage` persistence and zero server setup.

---

## 🏆 Hack2skill PromptWars × Synarch — "The Future We Need" (2026–2031)

| Challenge Pillar | EcoMark Implementation |
|---|---|
| **1. The Future Problem (2026–2031)** | Between 2026 and 2031, **EU CBAM** (€50–€100/t carbon border tariffs), **EU Digital Product Passports (DPP)**, and **India's CCTS** will automatically penalize or delist manufacturers that cannot prove per-unit embedded carbon—while consumers face unchecked greenwashing. |
| **2. Who Is Affected & Why Existing Tools Fail** | **63M+ MSMEs & export factories** lack expensive ERP/ESG teams (₹15L+/yr), and **consumers/procurement teams** have no instant point-of-sale way to verify sustainability claims. |
| **3. The EcoMark Solution** | **Two Doors, One Carbon Ledger**: (a) an 8-minute utility-bill-to-IPCC-grade reporting portal with **fuel-switching AI recommendations**, **SBTi trajectory**, and **Eco-Coin (ECT)** incentives; (b) a **tamper-evident WORM regulator audit trail**; and (c) a **zero-login Public DPP & QR Label Registry** for buyers. |
| **4. Interactive Future Impact** | Try the **5-Year Carbon Border & Net-Zero Impact Simulator** directly on `index.html`, or use **1-Click Instant Demo Access** on `index.html` / `login.html` to inspect the Enterprise, Regulator, and Consumer portals in seconds. |
| **5. 5-Year Societal & Economic Impact** | Protects MSME exporters from CBAM border tariffs, accelerates industrial fuel switching (e.g., Coal → Renewable Grid **−83% CO₂e**, Furnace Oil → Natural Gas **−35% CO₂e**), and turns verified decarbonization into consumer trust. |

### 📋 Submission Summary (Required Overview)
- **Chosen Vertical:** **Climate & Sustainability** (2026–2031 Industrial Carbon Transparency, EU CBAM Readiness & Digital Product Passports), with secondary alignment to **Digital Safety & Security** (tamper-evident WORM audit ledger).
- **Approach & Logic:** Converts raw factory utility bills into IPCC AR5 Scope 1 & 2 footprints (`CO₂e = Σ(quantity × emission_factor)`), assigns A+–D intensity grades, runs a **context-aware Fuel-Switching & Policy Decision Assistant** (`submit-report.html` & `policy-guide.html`) tailored to each facility's fuel mix and grade, and closes the behavioral loop with **Eco-Coin (ECT)** rewards and **QR Digital Product Passports**.
- **How the Solution Works:** Runs 100% client-side across three portals (**Enterprise**, **Regulator**, **Public Consumer Registry**) backed by `js/db.js` (`localStorage` + FNV-1a integrity-hashed audit logs) and `js/utils.js` (XSS escaping + debounced search). Judges can test any portal in one click from `index.html` or `login.html`.
- **Assumptions Made:** (1) `localStorage` + `sessionStorage` simulate Firestore/Firebase Auth for zero-setup evaluation; (2) India grid average emission factor is `0.82 kg CO₂e/kWh` (CEA/IPCC AR5); (3) 5-year CBAM tariff shield simulation assumes `€75/t` average border carbon price; (4) seeded accounts (`company1..20@ecomark.com`, `admin@ecomark.com`) are demo-only credentials.

### 🧪 Automated Testing
Run the zero-dependency Node.js test suite (`db`, `utils`, `html-audit`, and `smoke` checks):
```bash
npm test
```

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology |
|---|---|
| **Markup** | HTML5 Semantic |
| **Styling** | Tailwind CSS (CDN) + custom CSS variables |
| **Charts** | Chart.js (CDN) |
| **QR Codes** | qrcode.js (CDN, label generator) |
| **Icons** | Google Material Symbols |
| **Fonts** | Inter (Google Fonts) |
| **Database** | `js/db.js` — client-side localStorage engine simulating Firestore |
| **Auth** | `js/auth.js` — sessionStorage-based role routing |

---

## 📦 Full Directory Structure

```
stitch_project_idea_design_blueprint/
├── css/
│   └── style.css                  ← Global styles, transitions, scrollbars
├── js/
│   ├── db.js                      ← Simulated DB engine: seeding, IPCC factors, Eco-Coin logic
│   └── auth.js                    ← Client-side credentials & page-level route guards
│
├── company/                       ← Authenticated company (enterprise) portal (Grouped sidebars)
│   ├── dashboard.html             ← Dashboard [MY WORK]
│   ├── submit-report.html         ← Submit Report [MY WORK] + Green Recommendations
│   ├── my-products.html           ← My Products [MY WORK] + QR Code download
│   ├── eco-coins.html             ← Eco-Coins & Rewards [COMPLIANCE & REWARDS]
│   ├── compliance.html            ← My Compliance Status [COMPLIANCE & REWARDS] + SBTi trajectory
│   └── policy-guide.html          ← Policy Guide [REFERENCE] + Personalised roadmap
│
├── consumer/                      ← Public unauthenticated registry portal (Unified headers)
│   ├── search.html                ← Carbon score registry lookup
│   ├── compare.html               ← Exact-match comparative tool + AI visual compare
│   ├── product.html               ← Detailed carbon footprint review + better alternatives
│   └── label-generator.html       ← Printable carbon label + graceful product selector fallback
│
├── admin/
│   └── dashboard.html             ← Regulator enforcement dashboard (CSV export ledger, audit trail)
│
├── index.html                     ← Investor-ready dual-audience portal page (Split hero two-door layout)
├── compliance.html                ← Public Compliance & Policy Portal: ISO 14064, GHG Protocol, SEBI BRSR, EU CBAM (Unified header)
├── login.html                     ← Unified login (with a Public Registry lookup redirection banner)
├── register.html                  ← Corporate registration (+100 ECT on signup)
├── project_spec.md                ← Platform specification document
└── README.md                      ← This file
```

---

## 🚀 Getting Started

Open **`index.html`** in any modern browser. The entire platform runs client-side — no installs, no server.

### 👥 Seeded Demo Accounts

| Type | Email | Password | Company | Pre-seeded |
|---|---|---|---|---|
| **Company** | `company1@ecomark.com` | `company123` | Ravi Steel Industries (Pune) | 2 reports · Grade C · 850 ECT |
| **Company** | `company2@ecomark.com` | `company123` | GreenWave Textiles (Surat) | 2 reports · Grade A · 1,450 ECT |
| **Company** | `company3@ecomark.com` | `company123` | SunBake Foods (Nashik) | 2 reports · Grade A+ · 1,950 ECT |
| **Company** | `company4@ecomark.com` | `company123` | Bharat Steel Works (Nagpur) | 2 reports · Grade C · 900 ECT |
| **Company** | `company5@ecomark.com` | `company123` | Surat Fab Co. (Surat) | 2 reports · Grade A · 1,200 ECT |
| **Company** | `company6@ecomark.com` | `company123` | Golden Grains Ltd. (Indore) | 2 reports · Grade B · 700 ECT |
| **Company** | `company9@ecomark.com` | `company123` | Apex Steel Ind. (Jamshedpur) | 2 reports · Grade B · 800 ECT |
| **Company** | `company10@ecomark.com` | `company123` | Deccan Alloys (Hyderabad) | 2 reports · Grade B · 950 ECT |
| **Company** | `company11@ecomark.com` | `company123` | Lion Iron & Steel (Bellary) | 2 reports · Grade A · 1,100 ECT |
| **Company** | `company12@ecomark.com` | `company123` | Vardhman Steels (Ludhiana) | 2 reports · Grade C · 650 ECT |
| **Company** | `company13@ecomark.com` | `company123` | Indus Weaves Co. (Coimbatore) | 2 reports · Grade A · 1,300 ECT |
| **Company** | `company14@ecomark.com` | `company123` | Silk Route Fabrics (Bhagalpur) | 2 reports · Grade B · 750 ECT |
| **Company** | `company15@ecomark.com` | `company123` | Yarn & Loom Corp. (Ahmedabad) | 2 reports · Grade A+ · 1,400 ECT |
| **Company** | `company16@ecomark.com` | `company123` | Kora Cotton Mills (Madurai) | 2 reports · Grade A · 900 ECT |
| **Company** | `company17@ecomark.com` | `company123` | Silver Flour Mills (Bhopal) | 2 reports · Grade A · 850 ECT |
| **Company** | `company18@ecomark.com` | `company123` | Annapurna Grains (Varanasi) | 2 reports · Grade A+ · 1,250 ECT |
| **Company** | `company19@ecomark.com` | `company123` | Narmada Agro Foods (Jabalpur) | 2 reports · Grade B · 700 ECT |
| **Company** | `company20@ecomark.com` | `company123` | Royal Chakki Mills (Kota) | 2 reports · Grade A · 900 ECT |
| **Admin** | `admin@ecomark.com` | `admin` | EcoMark Regulator Bureau | All aggregate views + enforcement tools |

---

## 🧪 End-to-End Test Scenarios

### 1. Enterprise Flow — Report Submission + Green Recommendations

1. Go to `index.html` → **Login** → sign in as `company1@ecomark.com / company123`
2. Note starting metrics: **Grade C**, **2,628 kg YTD**, **850 ECT**
3. Navigate to **Submit Report** (sidebar)
4. Fill the form:
   - Quarter: `2024-Q4`
   - Product Name: `Steel Rod Grade-60`
   - Batch Size: `1000` units
   - Fuel Row 1: `Diesel Fuel` → `400` litres
   - Fuel Row 2: Add row → `Electricity` → `150` kWh
5. Click **Calculate & Submit**
6. **Expected maths:**
   - Diesel: 400 × 2.68 = 1,072.0 kg CO₂e
   - Electricity: 150 × 0.82 = 123.0 kg CO₂e
   - Total: **1,195.0 kg** → CO₂e/unit: **1.1950 kg** → **Grade A**
7. ✅ Success modal shows: Grade A badge, +coins credited
8. 🟢 **Green Energy Recommendation card** appears in the modal because diesel was used: `"If you replace Diesel with CNG, your score could improve from A → A"`
9. Click **View Action Plan** → lands on `policy-guide.html` showing the 3-step Grade A roadmap

---

### 2. Policy Compliance Panel (Dashboard)

1. After submitting, go to **Dashboard**
2. ✅ **Regulatory Compliance Status card** appears:
   - **BEE PAT**: Green ✓ Compliant (report filed in last 90 days)
   - **SEBI BRSR**: Green ✓ Compliant (Scope 1 & 2 logged this year)
   - **Deadline countdown**: Days remaining to 30 September (EPA Form V deadline)
3. Click **View Action Plan** to open the personalised policy guide

---

### 3. Score Improvement Roadmap (Policy Guide)

1. Navigate to **Policy Guide** (sidebar) → `company/policy-guide.html`
2. See your animated score progress ring, fuel-switching recommendations with projected grade improvements
3. 3-step action plan is auto-generated for your grade:
   - **Grade D**: Reduce highest fuel 30% → diversify → add renewables
   - **Grade C**: Shift 20% diesel to CNG → quarterly filings → 10% reduction target
   - **Grade B**: Switch one fuel to renewable → hit Grade A → file SBTi commitment
   - **Grade A**: Maintain 4 quarters → ESG report → target A+
   - **Grade A+**: Full Scope 3 → GRI/CDP disclosure → India CCTS carbon credits

---

### 4. Eco-Coins Redemption

1. Navigate to **Eco-Coins** tab
2. See the new transaction log (On-Time: +50 ECT, Grade A bonus: +300 ECT, 10%+ reduction bonus: +500 ECT)
3. Click **Redeem** on any perk (e.g. ESG Audit Waiver, 800 ECT)
4. ✅ Balance decrements, transaction logged, success toast shown

---

### 5. My Compliance Tracker

1. Navigate to **My Compliance** → `company/compliance.html`
2. Overall compliance score badge (A / At Risk / Non-Compliant) derived from report history
3. Per-regulation cards: EPA 1986, SEBI BRSR, BEE PAT, EU CBAM
4. **SBTi trajectory calculator** auto-runs across all filed reports: shows 1.5°C / 2°C / below-pace alignment

---

### 6. Consumer — Public Product Search

1. Open `consumer/search.html` (no login)
2. Search `"steel"`, `"Ravi"`, or `"textile"`
3. Filter by Grade **A** pill → only green-rated products shown
4. Filter by Industry → narrows by sector
5. Click any card → lands on the product detail page

---

### 7. Consumer — Product Detail (New Sections)

1. Open `consumer/product.html?productId=prod_ravi_steel`
2. ✅ **Sustainability Tip** block renders below lifecycle chart — Grade C shows: _"This product's footprint is above sector average. Equivalent to driving X km per unit."_
3. ✅ **Better Alternatives** section shows up to 3 products in the same category with equal or better score
4. Click **Download Print Label** → redirects to `label-generator.html?productId=prod_ravi_steel`

---

### 8. Printable Carbon Label
*(Note: To maintain focus, "Labels" has been removed from the top navigation bar and is only accessible contextually from a product details page).*
1. Open `consumer/label-generator.html?productId=prod_ravi_steel`
2. Label renders at 340×189px (90×50mm at 96dpi):
   - EcoMark logo, Product name, Company, Score badge (colour-coded), CO₂e/unit, live QR code, "Scan to verify at ecomark.app"
3. Click **Print Label** → `window.print()` fires; `@media print` hides everything except the label; `@page` sets size to 90×50mm
4. Use the 3 size buttons to preview at 75% / 100% / 130%

---

### 9. Regulator / Admin Portal
*(Note: Regulator view has been refactored to use a company-congruent sidebar layout with a distinct Regal Indigo/Blue accent color to distinguish the view, with horizontal tabs hidden).*
1. Log out → login as `admin@ecomark.com / admin`
2. Navigate via the sidebar sections:
   - **OVERSIGHT**:
     - **Dashboard**: Switches to the Analytics tab (KPI cards, emissions chart, Eco-Coin leaderboard)
     - **Verify Reports**: Switches to the Compliance Enforcement tab (per-company status cards with **Issue Notice** and **Send Reminder** buttons — all actions are logged to the tamper-evident audit trail)
   - **DATA**:
     - **All Companies**: Switches to the Facility Registry tab (sortable, filterable table of all registered companies)
     - **Audit Log**: Switches to the Audit Log tab (WORM-style log with lock icons for every action)
     - **Export Ledger**: Triggers compilation and download of all company audit data as a spreadsheet (CSV)
   - **ACCOUNT**:
     - **Log Out**: Securely signs out the active session.

---

## 📋 Public Policy & Compliance Portal

Open `compliance.html` from the landing page (no login) to access:

- **Full regulatory framework** coverage: EPA 1986, BEE PAT Cycle 7, SEBI BRSR Principle 6, India NDC, ISO 14064-1, GHG Protocol, EU CSRD, EU CBAM, SBTi, TCFD
- **Real penalty tables**: ₹1L/day EPA fines, ₹25Cr SEBI penalties, €50/tonne CBAM charges
- **Compliance checklist** for SMEs vs large/listed enterprises
- **EcoMark ↔ Framework mapping** table
- **Interactive FAQ** (8 questions, expand/collapse)

---

## 🧮 IPCC Emission Coefficients (AR5)

All calculations use these verified IPCC factors:

| Fuel / Utility | Factor | Unit |
|---|---|---|
| **Diesel Fuel** | 2.68 | kg CO₂e / Litre |
| **Petrol / Gasoline** | 2.31 | kg CO₂e / Litre |
| **LPG** | 1.51 | kg CO₂e / Litre |
| **Natural Gas** | 2.04 | kg CO₂e / m³ |
| **Coal (Bituminous)** | 2.42 | kg CO₂e / kg |
| **Furnace Oil** | 3.15 | kg CO₂e / Litre |
| **Biomass (Wood chips)** | 0.41 | kg CO₂e / kg |
| **Electricity (Grid Avg.)** | 0.82 | kg CO₂e / kWh |

## 🟢 Carbon Score Grading Thresholds

| Grade | CO₂e / unit | Meaning |
|---|---|---|
| **A+** | ≤ 0.5 kg | Ultra-Green — Top 5% |
| **A** | ≤ 2.0 kg | Green — Below average |
| **B** | ≤ 5.0 kg | Moderate — Near average |
| **C** | ≤ 10.0 kg | High Carbon |
| **D** | > 10.0 kg | Very High Carbon |

---

## 🌱 Green Energy Switching Reference

| From Fuel | Recommended Switch | CO₂e Reduction |
|---|---|---|
| Diesel | CNG (Compressed Natural Gas) | **−24%** |
| Coal | Grid Electricity (Renewable Mix) | **−83%** |
| Furnace Oil | Natural Gas | **−35%** |
| Petrol | CNG or Electric Fleet | **−28%** |
| LPG | Solar Thermal / Biomass | **−15%** |

---

## 📐 Regulatory Compliance Reference

| Regulation | Scope | Applies To | EcoMark Coverage |
|---|---|---|---|
| **EPA 1986** | Annual Form V emission statement | All industries | ✅ Quarterly Scope 1 reports |
| **BEE PAT Scheme** | Energy consumption targets | Designated Consumers (≥30,000 MTOE/yr for steel) | ✅ Quarterly energy data + DC filing |
| **SEBI BRSR** | Scope 1 & 2 disclosure, GHG intensity | Top-1000 listed companies (FY23+ mandatory) | ✅ BRSR P6 Essential Indicators 1–7 |
| **EU CBAM** | Embedded carbon in exported goods | Steel, aluminium, cement, fertilisers, hydrogen | ✅ CO₂e/unit = CBAM "actual emissions" |
| **ISO 14064-1** | GHG inventory methodology | All organisations seeking third-party verification | ✅ IPCC AR5 factors, Scope 1 & 2 |
| **SBTi** | 1.5°C-aligned reduction targets | Voluntary — all sectors | ✅ Auto-trajectory calculator in policy-guide |

---

*© 2024 EcoMark Industrial Carbon Accounting — Built for India's net-zero industrial transition.*
