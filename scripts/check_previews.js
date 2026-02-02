const axios = require('axios');

const CLIENT_ID = '9fcaf779289e4b5297d64b5ab36fc388';
const CLIENT_SECRET = '1c5f9a07e8364ae0aa141838a85b1668';

async function checkPreviews() {
    try {
        // 1. Get Token
        const authString = Buffer.from(CLIENT_ID + ':' + CLIENT_SECRET).toString('base64');
        const authReq = await axios.post(
            'https://accounts.spotify.com/api/token',
            'grant_type=client_credentials',
            { headers: { 'Authorization': 'Basic ' + authString, 'Content-Type': 'application/x-www-form-urlencoded' } }
        );
        const token = authReq.data.access_token;

        // 2. Search for various artists
        const queries = ['Taylor Swift', 'Drake', 'Ed Sheeran', 'Mozart'];

        for (const q of queries) {
            console.log(`\nSearching for: ${q}`);
            const searchReq = await axios.get('https://api.spotify.com/v1/search', {
                params: { q: q, type: 'track', limit: 3 },
                headers: { 'Authorization': 'Bearer ' + token }
            });

            searchReq.data.tracks.items.forEach(t => {
                console.log(`- ${t.name}: Preview URL? ${t.preview_url ? 'YES (' + t.preview_url.substring(0, 30) + '...)' : 'NO'}`);
            });
        }

    } catch (err) {
        console.error('Check Failed:', err.message);
    }
}

checkPreviews();
