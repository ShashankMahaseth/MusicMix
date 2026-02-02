const axios = require('axios');

async function verifyPhishV2() {
    console.log('--- Testing User URL: https://phish.in/api/v2/shows ---');
    try {
        const response = await axios.get('https://phish.in/api/v2/shows', {
            headers: { 'Accept': 'application/json' }
        });
        console.log('V2 Success Status:', response.status);
        console.log('V2 Type:', typeof response.data);

        if (response.data) {
            console.log('Keys:', Object.keys(response.data));

            // Check for standard "success/data" envelope
            if (response.data.data && Array.isArray(response.data.data)) {
                console.log('Found .data Array! Length:', response.data.data.length);
                console.log('Sample Item:', JSON.stringify(response.data.data[0], null, 2));
            } else if (Array.isArray(response.data)) {
                console.log('Found Direct Array! Length:', response.data.length);
                console.log('Sample Item:', JSON.stringify(response.data[0], null, 2));
            } else {
                console.log('Structure Unknown. Dumping first 200 chars:', JSON.stringify(response.data).substring(0, 200));
            }
        }

    } catch (err) {
        console.log('V2 Failed:', err.message);
        if (err.response) console.log('Status:', err.response.status);
    }
}

verifyPhishV2();
