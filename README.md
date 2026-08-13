# L Kitchen Addiction - Restaurant POS Billing MVP

An elegant, premium, lightweight client-side Point of Sale (POS) and Billing web application developed specifically for **L Kitchen Addiction**. 

The system features multi-table order tracking, bill revision increments, automated calculation formulas, and standard 80mm thermal receipt printing capability.

## Project Details
* **Restaurant Name:** L Kitchen Addiction
* **Address:** 3rd floor, Jos Alukkas building, opp. Sampath Vinayaka Temple Road, Facor Layout, Asilmetta, Visakhapatnam, Andhra Pradesh 530003
* **Phone:** 077027 20401
* **Default Configurations:**
  * GST / Tax: **5%**
  * Service Charge: **2%**

---

## Key Features

1. **Multi-Table Management Architecture**
   - Supports **10 active dining tables** concurrently.
   - An elegant Table Selector bar is located at the top of the interface. Switching between tables changes the loaded cart state instantly.
   - Table occupied states are highlighted with visual badges (e.g., *Occupied* in warning red/orange and *Vacant* in subtle gray).

2. **Session Storage Ephemeral Persistence**
   - No database is required! Cart details are preserved on the client-side using browser `sessionStorage` keys (`kitchen_table_1` through `kitchen_table_10`).
   - Refreshing or reloading the page **does not** wipe out the active tables' contents.
   - The session terminates naturally and securely when the browser tab is closed, leaving zero persistent history on the client system.
   - Active orders are cleared only upon clicking "Clear Order" or successfully executing a "Settle & Close Table" action.

3. **Upscale Soft Light Aesthetics**
   - Tailored design featuring a warm off-white cream background (`#FBF9F5`) and muted sage/slate accents (`#5A6E65`).
   - Custom transitions, interactive card highlights, and sleek micro-animations for button presses.
   - Split-screen workspace optimized for dual tasks: category filtering on the left, order summary billing calculations on the right.

4. **Missed Item / Bill Revision Engine**
   - Handles post-printing modifications gracefully.
   - Printing a table's bill locks the invoice state. If staff add new items or adjust quantities afterward, the system increments a revision counter (e.g., Table 3, Bill `#103` changes to `#103-R1`, `#103-R2`, etc.).

5. **Thermal Print Engine**
   - Built-in thermal receipt page structure using customized `@media print` CSS configurations.
   - Standard 80mm receipt format fits standard thermal receipt rolls automatically when clicking "Print Bill" or running `window.print()`.

---

## File Structure

```
D:\kitchen_addiction_MVP/
│
├── index.html     # Main POS workspace layout and print container
├── style.css      # Premium color tokens, layout, and @media print thermal styles
├── app.js         # State handling, calculations, session caching, and print events
├── menu.json      # Comprehensive food and pricing database (synced from menu_ka.json)
└── README.md      # Setup, operation, and architecture documentation
```

---

## Setup & Running Locally

### Option A: Direct Local Execution (No Server Needed)
Double-click [index.html](file:///D:/kitchen_addiction_MVP/index.html) to open the application in any modern web browser.
> [!NOTE]
> The application is equipped with a dual-loading strategy. If opened directly via the `file://` protocol, browser CORS restrictions may prevent fetching the external `menu.json` file. The application detects this and automatically loads an embedded copy of the **L Kitchen Addiction** menu configuration, making it fully functional out-of-the-box.

### Option B: Local Web Server (Recommended)
To run the system through an HTTP server, navigate to the folder using your terminal and run a lightweight server:

#### Using Python:
```bash
python -m http.server 8000
```
Then, open `http://localhost:8000` in your browser.

#### Using Node.js (npx):
```bash
npx serve .
```
Then, open `http://localhost:3000` in your browser.

---

## Operational Guide

1. **Selecting a Table:** Click any Table button in the top bar to view its active cart.
2. **Adding Dishes:** Browse dishes using the category list on the left, or search using the search bar. Click any item card to add it to the active table's cart.
3. **Adjusting Quantities:** Modify item counts in the right-side summary cart with `+` and `-` controls.
4. **Printing Receipt:** Click **Print Bill** to open the browser print dialog. Select your 80mm thermal printer (or print to PDF). The bill status changes to *Printed*.
5. **Handling Revisions:** If items are added or modified after printing, the status updates to *Active Order* and the Bill ID increments with a revision suffix (e.g., `-R1`).
6. **Settling & Closing:** Click **Settle & Close Table** when the customer pays. This clears the table session and resets it to *Vacant*.
