// Replace with your Google Client ID
const CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE';
// Replace with your Google Sheet ID
const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';
const API_KEY = 'YOUR_GOOGLE_API_KEY_HERE'; // Optional, for public sheets

let tokenClient;
let gapiInited = false;
let gisInited = false;

function gapiLoaded() {
    gapi.load('client', initializeGapiClient);
}

async function initializeGapiClient() {
    await gapi.client.init({
        apiKey: API_KEY,
        discoveryDocs: ['https://sheets.googleapis.com/$discovery/rest?version=v4'],
    });
    gapiInited = true;
    maybeEnableButtons();
}

function gisLoaded() {
    tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/spreadsheets',
        callback: '', // defined later
    });
    gisInited = true;
    maybeEnableButtons();
}

function maybeEnableButtons() {
    if (gapiInited && gisInited) {
        document.getElementById('signin-button').innerHTML = '<div id="g_id_onload" data-client_id="' + CLIENT_ID + '" data-callback="handleCredentialResponse"></div><div class="g_id_signin" data-type="standard"></div>';
    }
}

function handleCredentialResponse(response) {
    const responsePayload = decodeJwtResponse(response.credential);
    console.log("ID: " + responsePayload.sub);
    console.log('Full Name: ' + responsePayload.name);
    console.log('Given Name: ' + responsePayload.given_name);
    console.log('Family Name: ' + responsePayload.family_name);
    console.log("Image URL: " + responsePayload.picture);
    console.log("Email: " + responsePayload.email);

    // Show the form after sign-in
    document.getElementById('data-form').style.display = 'block';
    document.getElementById('signin-button').style.display = 'none';
    document.getElementById('status').innerText = 'Signed in as ' + responsePayload.email;
}

function decodeJwtResponse(token) {
    var base64Url = token.split('.')[1];
    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    var jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
}

document.getElementById('data-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    try {
        // Request access token if needed
        tokenClient.callback = async (resp) => {
            if (resp.error !== undefined) {
                throw (resp);
            }
            // Append data to Google Sheet
            await appendToSheet(name, email, message);
        };

        if (gapi.client.getToken() === null) {
            tokenClient.requestAccessToken({prompt: 'consent'});
        } else {
            tokenClient.requestAccessToken({prompt: ''});
        }
    } catch (err) {
        console.error(err);
        document.getElementById('status').innerText = 'Error: ' + err.message;
    }
});

async function appendToSheet(name, email, message) {
    try {
        const response = await gapi.client.sheets.spreadsheets.values.append({
            spreadsheetId: SHEET_ID,
            range: 'Sheet1!A:C', // Adjust range as needed
            valueInputOption: 'RAW',
            resource: {
                values: [[name, email, message]]
            }
        });
        document.getElementById('status').innerText = 'Data submitted successfully!';
        document.getElementById('data-form').reset();
    } catch (err) {
        console.error(err);
        document.getElementById('status').innerText = 'Error submitting data: ' + err.message;
    }
}

// Load Google APIs
gapiLoaded();
gisLoaded();