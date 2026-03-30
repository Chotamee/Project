# How to Deploy "The Science Lab"

Follow these exact steps to copy the code into your Google Apps Script project. We have combined all the frontend code (HTML, CSS, JS) into a **single file** (`Index.html`) to make copy-pasting incredibly easy for you!

## Step 1: Open Google Apps Script
1. Go to your Google Sheet.
2. In the top menu, click **Extensions > Apps Script**.
3. This will open a new Google Apps Script project.

## Step 2: Paste the Backend Code
1. In the Apps Script editor, you will see a file named `Code.gs` on the left side. Let's start there.
2. Open `C:\Users\zogog\Desktop\Projects\Science\Code.gs` on your computer.
3. **Copy all the text** from that file.
4. Go back to Apps Script, delete whatever is already in `Code.gs`, and **Paste** the code.
5. On lines 1 and 2 of this file, replace `"YOUR_GOOGLE_SHEET_ID"` and `"YOUR_GEMINI_API_KEY"` with your actual ID and Key.

## Step 3: Paste the Frontend Code
1. Now, in the left-hand menu of Apps Script, click the **+ (Plus)** button next to "Files".
2. Select **HTML**.
3. Name the new file exactly: `Index` (it will automatically add the `.html` extension).
4. Open the file `C:\Users\zogog\Desktop\Projects\Science\Index.html` on your PC.
5. **Copy all the text** from that file.
6. Go back to Apps Script, delete whatever boilerplate HTML is in `Index.html`, and **Paste** the code.

## Step 4: Deploy the App!
1. At the top right of the screen, click the **Deploy** button.
2. Select **New deployment**.
3. Click the gear icon next to "Select type" and choose **Web app**.
4. Set the following settings:
   - **Description**: The Science Lab
   - **Execute as**: Me
   - **Who has access**: Anyone (or Anyone with Google Account, depending on your needs)
5. Click **Deploy**.
6. You will be asked to authorize the application to run under your account (it needs permission to edit your Sheets and connect to an external API like Gemini). Accept these permissions.
7. Once deployed, you will get a **Web App URL**. Open this link in your browser to view your new "Science Lab" dashboard!

## Step 5: Preparing Your Google Sheets
Make sure your Google Spreadsheet has two sheets created so the script doesn't error out when saving or loading:
1. A sheet named: `QueryHub_Logs` (for saving chat history).
2. A sheet named: `Dataset` (to load the table in the Math Tools section). You can add `ID`, `Data 1`, `Data 2`, `Data 3` in the first row as headers.
