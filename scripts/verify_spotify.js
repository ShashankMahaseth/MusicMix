const axios = require('axios');

const CLIENT_ID = '9fcaf779289e4b5297d64b5ab36fc388';
const CLIENT_SECRET = '1c5f9a07e8364ae0aa141838a85b1668';

async function verifySpotifyAuth() {
    console.log('--- Requesting Spotify Access Token ---');
    try {
        const authString = Buffer.from(CLIENT_ID + ':' + CLIENT_SECRET).toString('base64');

        const response = await axios.post(
            'https://accounts.spotify.com/api/token',
            'grant_type=client_credentials',
            {
                headers: {
                    'Authorization': 'Basic ' + authString,
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );

        console.log('Token Status:', response.status);
        if (response.data && response.data.access_token) {
            console.log('Access Token Received (Truncated):', response.data.access_token.substring(0, 20) + '...');
            console.log('Expires In:', response.data.expires_in);

            // Step 2: Test Search
            await testSearch(response.data.access_token);
        }

    } catch (err) {
        console.error('Auth Failed:', err.message);
        if (err.response) console.error('Details:', err.response.data);
    }
}

async function testSearch(token) {
    console.log('\n--- Testing Search API ---');
    try {
        const response = await axios.get('https://api.spotify.com/v1/search', {
            params: { q: 'Imagine Dragons', type: 'track', limit: 1 },
            headers: { 'Authorization': 'Bearer ' + token }
        });
        console.log('Search Status:', response.status);
        const item = response.data.tracks.items[0];
        console.log('Found Track:', item.name, 'by', item.artists[0].name);
        console.log('Preview URL:', item.preview_url ? 'Yes' : 'No');
        console.log('Album Art:', item.album.images[0].url);
    } catch (err) {
        console.error('Search Failed:', err.message);
    }
}

verifySpotifyAuth();
