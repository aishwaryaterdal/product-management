const fetch = require('node-fetch'); // Needs node-fetch, but standard node valid for recent versions or use http
const http = require('http');

const login = () => {
    const data = JSON.stringify({
        email: 'admin@example.com',
        password: '123456'
    });

    const options = {
        hostname: 'localhost',
        port: 5001,
        path: '/api/users/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    };

    const req = http.request(options, (res) => {
        console.log(`STATUS: ${res.statusCode}`);
        let body = '';
        res.on('data', (chunk) => body += chunk);
        res.on('end', () => {
            console.log('BODY: ' + body);
        });
    });

    req.on('error', (e) => {
        console.error(`problem with request: ${e.message}`);
    });

    req.write(data);
    req.end();
};

login();
