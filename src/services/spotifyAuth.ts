import axios from 'axios';
import { Buffer } from 'buffer';

const CLIENT_ID = '9fcaf779289e4b5297d64b5ab36fc388';
const CLIENT_SECRET = '1c5f9a07e8364ae0aa141838a85b1668';

let token: string | null = null;
let tokenExpiration: number = 0;

export const getAccessToken = async (): Promise<string> => {
    const now = Date.now();
    if (token && now < tokenExpiration) {
        return token;
    }

    try {
        const authString = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
        const response = await axios.post(
            'https://accounts.spotify.com/api/token',
            'grant_type=client_credentials',
            {
                headers: {
                    'Authorization': `Basic ${authString}`,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }
        );

        token = response.data.access_token;
        // Set expiration 5 minutes before actual expiry to be safe (expires_in is usually 3600s)
        tokenExpiration = now + (response.data.expires_in * 1000) - 300000;
        return token as string;
    } catch (error) {
        console.error('Failed to refresh Spotify token', error);
        throw error;
    }
};
