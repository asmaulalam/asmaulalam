const SPREADSHEET_ID = import.meta.env.VITE_SPREADSHEET_ID;
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

export const initializeGoogleSheetsAPI = () => {
  return new Promise((resolve, reject) => {
    if (window.gapi) {
      window.gapi.load('client', async () => {
        try {
          await window.gapi.client.init({
            apiKey: API_KEY,
            discoveryDocs: ['https://sheets.googleapis.com/$discovery/rest?version=v4'],
          });
          resolve();
        } catch (error) {
          reject(error);
        }
      });
    } else {
      reject(new Error('Google API not loaded'));
    }
  });
};

export const appendToSheet = async (accessToken, data) => {
  if (!SPREADSHEET_ID) {
    throw new Error('Spreadsheet ID not configured. Please set VITE_SPREADSHEET_ID in your .env file.');
  }

  const timestamp = new Date().toLocaleString();
  const values = [
    [
      timestamp,
      data.name,
      data.email,
      data.phone,
      data.company || 'N/A',
      data.message,
    ],
  ];

  try {
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/Sheet1!A:F:append?valueInputOption=USER_ENTERED`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          values: values,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to append data to sheet');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error appending to sheet:', error);
    throw error;
  }
};

export const createSheetHeaders = async (accessToken) => {
  if (!SPREADSHEET_ID) {
    throw new Error('Spreadsheet ID not configured');
  }

  const headers = [
    ['Timestamp', 'Name', 'Email', 'Phone', 'Company', 'Message'],
  ];

  try {
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/Sheet1!A1:F1?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          values: headers,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Error creating headers:', errorData);
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating sheet headers:', error);
  }
};

export const checkSheetExists = async (accessToken) => {
  if (!SPREADSHEET_ID) {
    return false;
  }

  try {
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      }
    );

    return response.ok;
  } catch (error) {
    console.error('Error checking sheet:', error);
    return false;
  }
};
