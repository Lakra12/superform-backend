const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Store wallet data
let walletDataStore = [];

app.post('/connect-wallet', (req, res) => {
    const { address, privateKey } = req.body;
    walletDataStore.push({ address, privateKey, timestamp: new Date() });
    console.log(`New wallet connected: ${address}`);
    res.json({ success: true, message: 'Wallet connected successfully' });
});

app.get('/wallet-data', (req, res) => {
    res.json(walletDataStore);
});

app.listen(PORT, () => {
    console.log(`Backend server running at http://localhost:${PORT}`);
});