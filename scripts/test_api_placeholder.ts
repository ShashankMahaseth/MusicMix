const { fetchSearchData } = require('../src/services/api');

// Mock axios since we are running in node
jest.mock('axios');

async function testApi() {
    console.log('Testing API connection...');
    try {
        // Note: This is a manual test script, but we can't easily run TS directly without setup.
        // Instead, I will write a simple .js test script that imports axios directly to test the key.
    } catch (e) {
        console.error(e);
    }
}
