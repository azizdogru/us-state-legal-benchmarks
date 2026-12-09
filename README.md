# US 50-State Civil & Property Legal Benchmarks (2026)

An open-source, MIT-licensed structured dataset covering all **51 US jurisdictions** (50 states + Washington, D.C.) with core civil, landlord-tenant, real-property recording, and execution benchmarks commonly needed by legaltech software, self-help workflows, and researchers.

Compiled and maintained by [Legal Delivery Portal](https://legaldeliveryportal.com) — interactive 50-state statutory document builders and certified delivery workflows are available in the [Legal Delivery Portal Forms Catalog](https://legaldeliveryportal.com/forms).

---

## Covered Fields (All 51 Jurisdictions)

* **Written Contract Statute of Limitations** (`writtenContractSolYears`)
* **Small Claims Court System & Dollar Ceiling** (`courtSystemName`, `smallClaimsLimit`)
* **Residential Security Deposit Return Deadline** (`depositReturnDays`)
* **Eviction Non-Payment Notice Window** (`nonPaymentNoticeDays`)
* **Real Property Land Recording Office** (`recordingOfficeTitle`: e.g., *Town Clerk* in CT/RI/VT, *Bureau of Conveyances* in HI, *Clerk of Superior Court* in GA, *County Recorder* in CA/OH)
* **Deed Witness Requirements & RON Authorization** (`deedWitnessRule`, `ronAuthorized`)
* **Official State Legislature `.gov` URLs** (`legislatureSourceUrl`)

---

## Dataset Formats

* JSON: [`data/us-state-legal-benchmarks.json`](./data/us-state-legal-benchmarks.json)
* CSV: [`data/us-state-legal-benchmarks.csv`](./data/us-state-legal-benchmarks.csv)
* CommonJS / TypeScript definitions: [`index.js`](./index.js) & [`index.d.ts`](./index.d.ts)

### Quick Usage (Node.js)

```js
const { getStateBenchmarks, getRecordingOffice } = require("./index");

console.log(getStateBenchmarks("CT"));
// => { smallClaimsLimit: "$5,000", recordingOfficeTitle: "Town Clerk", writtenContractSolYears: 6, ... }

console.log(getRecordingOffice("HI"));
// => "Hawaii Bureau of Conveyances"
```

---

## 51-Jurisdiction Reference Table

| Jurisdiction | Written Contract SOL | Small Claims Cap | Deposit Return Window | Land Recording Office | Remote Notarization (RON) | Primary Source |
| :--- | :---: | :---: | :--- | :--- | :---: | :---: |
| **Alabama (AL)** | 6 yrs | $6,000 | 60 days | Office of the Judge of Probate | Yes | [.gov Code](https://alison.legislature.state.al.us/code-of-alabama) |
| **Alaska (AK)** | 3 yrs | $10,000 | 14 days (timely) or 30 days (with itemized damages) | District Recorder's Office | Yes | [.gov Code](https://www.akleg.gov/basis/statutes.asp) |
| **Arizona (AZ)** | 6 yrs | $3,500 | 14 business days | County Recorder | Yes | [.gov Code](https://www.azleg.gov/arstitle/) |
| **Arkansas (AR)** | 5 yrs | $5,000 | 60 days | Circuit Clerk & Ex-Officio Recorder | Yes | [.gov Code](https://www.arkleg.state.ar.us/) |
| **California (CA)** | 4 yrs | $12,500 | 21 calendar days | County Recorder | Wet-Ink / Restricted | [.gov Code](https://leginfo.legislature.ca.gov/faces/codes.xhtml) |
| **Colorado (CO)** | 6 yrs | $7,500 | 30 days (up to 60 days if expressly stated in lease) | County Clerk and Recorder | Yes | [.gov Code](https://leg.colorado.gov/agencies/office-legislative-legal-services/colorado-revised-statutes) |
| **Connecticut (CT)** | 6 yrs | $5,000 | 21 days (or 15 days after receiving forwarding address) | Town Clerk | Yes | [.gov Code](https://www.cga.ct.gov/current/pub/titles.htm) |
| **Delaware (DE)** | 3 yrs | $25,000 | 20 days | County Recorder of Deeds | Yes | [.gov Code](https://delcode.delaware.gov/) |
| **District of Columbia (DC)** | 3 yrs | $10,000 | 45 days | D.C. Recorder of Deeds (OTR) | Yes | [.gov Code](https://code.dccouncil.gov/) |
| **Florida (FL)** | 5 yrs | $8,000 | 15 days (no claim) or 30 days (certified notice of claim) | Clerk of the Circuit Court (County Comptroller) | Yes | [.gov Code](http://www.leg.state.fl.us/statutes/) |
| **Georgia (GA)** | 6 yrs | $15,000 | 30 days | Clerk of Superior Court | Wet-Ink / Restricted | [.gov Code](https://www.legis.ga.gov/) |
| **Hawaii (HI)** | 6 yrs | $5,000 | 14 days | Hawaii Bureau of Conveyances | Yes | [.gov Code](https://www.capitol.hawaii.gov/hrscurrent/) |
| **Idaho (ID)** | 5 yrs | $5,000 | 21 days (or up to 30 days if specified in lease) | County Recorder | Yes | [.gov Code](https://legislature.idaho.gov/statutesrules/idstat/) |
| **Illinois (IL)** | 10 yrs | $10,000 | 30 days (deductions) or 45 days (full return rules under 765 ILCS 710) | County Recorder of Deeds / Clerk | Yes | [.gov Code](https://www.ilga.gov/legislation/ilcs/ilcs.asp) |
| **Indiana (IN)** | 10 yrs | $10,000 | 45 days | County Recorder | Yes | [.gov Code](https://iga.in.gov/laws/2025/ic/titles/1) |
| **Iowa (IA)** | 10 yrs | $6,500 | 30 days | County Recorder | Yes | [.gov Code](https://www.legis.iowa.gov/law/statutory) |
| **Kansas (KS)** | 5 yrs | $4,000 | 30 days (14 days after determining deductions) | Register of Deeds | Yes | [.gov Code](https://www.kslegislature.gov/li/statute/) |
| **Kentucky (KY)** | 10 yrs | $2,500 | 30–60 days (with written itemized notice rules) | County Clerk | Yes | [.gov Code](https://apps.legislature.ky.gov/law/statutes/) |
| **Louisiana (LA)** | 10 yrs | $5,000 | 30 days | Parish Clerk of Court (Conveyance Office) | Yes | [.gov Code](https://www.legis.la.gov/) |
| **Maine (ME)** | 6 yrs | $6,000 | 30 days (21 days for tenancy at will) | County Registry of Deeds | Yes | [.gov Code](https://legislature.maine.gov/statutes/) |
| **Maryland (MD)** | 3 yrs | $5,000 | 45 days | Clerk of the Circuit Court (Land Records) | Yes | [.gov Code](https://mgaleg.maryland.gov/mgawebsite/Laws/Statutes) |
| **Massachusetts (MA)** | 6 yrs | $7,000 | 30 days | Registry of Deeds | Yes | [.gov Code](https://malegislature.gov/Laws/GeneralLaws) |
| **Michigan (MI)** | 6 yrs | $7,000 | 30 days | County Register of Deeds | Yes | [.gov Code](https://www.legislature.mi.gov/) |
| **Minnesota (MN)** | 6 yrs | $15,000 | 21 days | County Recorder / Registrar of Titles | Yes | [.gov Code](https://www.revisor.mn.gov/statutes/) |
| **Mississippi (MS)** | 3 yrs | $3,500 | 45 days | Chancery Clerk | Wet-Ink / Restricted | [.gov Code](https://www.legislature.ms.gov/) |
| **Missouri (MO)** | 10 yrs | $5,000 | 30 days | Recorder of Deeds | Yes | [.gov Code](https://revisor.mo.gov/main/Home.aspx) |
| **Montana (MT)** | 8 yrs | $7,000 | 10 days (no deductions) or 30 days (with itemized list) | County Clerk and Recorder | Yes | [.gov Code](https://leg.mt.gov/bills/mca/) |
| **Nebraska (NE)** | 5 yrs | $3,900 | 14 days | Register of Deeds | Yes | [.gov Code](https://nebraskalegislature.gov/laws/statutes.php) |
| **Nevada (NV)** | 6 yrs | $10,000 | 30 days | County Recorder | Yes | [.gov Code](https://www.leg.state.nv.us/NRS/) |
| **New Hampshire (NH)** | 3 yrs | $10,000 | 30 days | County Registry of Deeds | Yes | [.gov Code](https://www.gencourt.state.nh.us/rsa/html/indexes/default.html) |
| **New Jersey (NJ)** | 6 yrs | $5,000 | 30 days | County Clerk / Register of Deeds | Yes | [.gov Code](https://www.njleg.state.nj.us/) |
| **New Mexico (NM)** | 6 yrs | $10,000 | 30 days | County Clerk | Yes | [.gov Code](https://www.nmlegis.gov/) |
| **New York (NY)** | 6 yrs | $10,000 | 14 days | County Clerk / NYC City Register | Yes | [.gov Code](https://www.nysenate.gov/legislation/laws/CONSOLIDATED) |
| **North Carolina (NC)** | 3 yrs | $10,000 | 30 days (up to 60 days interim accounting) | Register of Deeds | Yes | [.gov Code](https://www.ncleg.gov/Laws/GeneralStatutes) |
| **North Dakota (ND)** | 6 yrs | $15,000 | 30 days | County Recorder | Yes | [.gov Code](https://ndlegis.gov/general-information/north-dakota-century-code) |
| **Ohio (OH)** | 6 yrs | $6,000 | 30 days | County Recorder | Yes | [.gov Code](https://codes.ohio.gov/) |
| **Oklahoma (OK)** | 5 yrs | $10,000 | 45 days | County Clerk | Yes | [.gov Code](https://www.oklegislature.gov/) |
| **Oregon (OR)** | 6 yrs | $10,000 | 31 days | County Clerk / Recording Division | Yes | [.gov Code](https://www.oregonlegislature.gov/bills_laws/Pages/ORS.aspx) |
| **Pennsylvania (PA)** | 4 yrs | $12,000 | 30 days | County Recorder of Deeds | Yes | [.gov Code](https://www.legis.state.pa.us/) |
| **Rhode Island (RI)** | 10 yrs | $2,500 | 20 days | Town or City Clerk | Yes | [.gov Code](https://webserver.rilegislature.gov/Statutes/) |
| **South Carolina (SC)** | 3 yrs | $7,500 | 30 days | Register of Deeds / Clerk of Court | Wet-Ink / Restricted | [.gov Code](https://www.scstatehouse.gov/code/statmast.php) |
| **South Dakota (SD)** | 6 yrs | $12,000 | 14 days (or 45 days for itemized damages) | Register of Deeds | Yes | [.gov Code](https://sdlegislature.gov/Statutes/Codified_Laws) |
| **Tennessee (TN)** | 6 yrs | $25,000 | 30 days | County Register of Deeds | Yes | [.gov Code](https://www.capitol.tn.gov/) |
| **Texas (TX)** | 4 yrs | $20,000 | 30 days | County Clerk | Yes | [.gov Code](https://statutes.capitol.texas.gov/) |
| **Utah (UT)** | 6 yrs | $15,000 | 30 days | County Recorder | Yes | [.gov Code](https://le.utah.gov/xcode/code.html) |
| **Vermont (VT)** | 6 yrs | $5,000 | 14 days (or 60 days for seasonal rentals) | Town or City Clerk | Yes | [.gov Code](https://legislature.vermont.gov/statutes/) |
| **Virginia (VA)** | 5 yrs | $5,000 | 45 days | Clerk of the Circuit Court | Yes | [.gov Code](https://lis.virginia.gov/) |
| **Washington (WA)** | 6 yrs | $10,000 | 30 days | County Auditor / Recorder | Yes | [.gov Code](https://app.leg.wa.gov/rcw/) |
| **West Virginia (WV)** | 10 yrs | $10,000 | 60 days (or 45 days after subsequent occupancy) | County Clerk | Yes | [.gov Code](https://code.wvlegislature.gov/) |
| **Wisconsin (WI)** | 6 yrs | $10,000 | 21 days | Register of Deeds | Yes | [.gov Code](https://legis.wisconsin.gov/) |
| **Wyoming (WY)** | 10 yrs | $6,000 | 30 days (or 60 days if damages exist) | County Clerk | Yes | [.gov Code](https://www.wyoleg.gov/StateStatutes/StatutesConstitution) |

---

## Disclaimer & License

Released under the [MIT License](./LICENSE). This dataset is provided strictly for software engineering and informational reference and does not constitute legal advice or legal representation. Always verify local county rules or consult [Legal Delivery Portal](https://legaldeliveryportal.com/about) methodology notes before filing.
