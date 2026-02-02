const axios = require('axios');

const API_KEY = 'd116893cb3mshfaa7c2e4f74e9c2p14d787jsn2898b9df4c46';
const API_HOST = 'spotify23.p.rapidapi.com';

async function verify() {
    try {
        console.log('Sending request to RapidAPI...');
        const response = await axios.get('https://spotify23.p.rapidapi.com/search/', {
            params: { q: 'Imagine Dragons', type: 'multi', offset: '0', limit: '1' },
            headers: {
                'x-rapidapi-key': API_KEY,
                'x-rapidapi-host': API_HOST
            }
        });
        console.log('API Response Status:', response.status);
        console.log('Data received:', JSON.stringify(response.data?.tracks?.items?.[0]?.data?.name, null, 2));
    } catch (error) {
        console.error('API Verification Failed:', error.message);
        if (error.response) {
            console.error('Data:', error.response.data);
        }
    }
}

verify();
