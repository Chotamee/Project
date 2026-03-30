const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID'; // Replace with your actual Spreadsheet ID
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY'; // Replace with your actual Gemini API Key

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('The Science Lab')
    .setSandboxMode(HtmlService.SandboxMode.IFRAME);
}

/**
 * Saves data to a specified sheet.
 * data is an array of objects or an array of values.
 */
function saveToSheet(data, sheetName) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  
  // Example for array of values logging
  sheet.appendRow(data);
  return { success: true };
}

/**
 * Retrieves data from the specified sheet.
 */
function getFromSheet(sheetName) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) return [];
  
  const data = sheet.getDataRange().getValues();
  return data;
}

/**
 * Calls the Gemini API from the backend
 */
function askGemini(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`;
  
  const payload = {
    "contents": [{
      "parts": [{ "text": prompt }]
    }]
  };
  
  const options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };
  
  try {
    const response = UrlFetchApp.fetch(url, options);
    const result = JSON.parse(response.getContentText());
    
    if (result.candidates && result.candidates.length > 0) {
      const textResponse = result.candidates[0].content.parts[0].text;
      
      // Save history to Sheet automatically
      saveToSheet([new Date(), prompt, textResponse], "QueryHub_Logs");
      
      return textResponse;
    } else {
      return "No response from Gemini API.";
    }
  } catch (error) {
    return "Error communicating with Gemini: " + error.toString();
  }
}
