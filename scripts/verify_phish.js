const axios = require('axios');

// Often these "free" APIs still need a Bearer token if they are behind a gateway, 
// OR they might block requests without a user agent.
// The user said: "ok remove rapid Api Add this =>https://phish.in/api/v2/shows"
// Let's try v1 first as docs sometimes lag, and also v2.

async function verifyPhish() {
    console.log('--- Testing Phish.in API ---');

    // Method 1: v1 Public
    try {
        console.log('Attempt 1: v1 Public');
        const response = await axios.get('http://phish.in/api/v1/shows.json', { // Note http vs https, sometimes issues with ssl on older nodes
            headers: { 'Accept': 'application/json', 'User-Agent': 'MusicMix/1.0' }
        });
        console.log('Success v1! Count:', response.data.data.length);
        console.log('Sample:', JSON.stringify(response.data.data[0], null, 2));
        return;
    } catch (err) {
        console.log('Failed v1:', err.message);
    }

    // Method 2: v1 with Bearer (if user has one? No, they said just use the URL)
    // Maybe the 401 was actually a 403 or something else?
}

verifyPhish();
