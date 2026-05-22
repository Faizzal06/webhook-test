const express = require('express');
const app = express();
const PORT = 3000;

// Middleware untuk membaca JSON
app.use(express.json());

// Endpoint Webhook
app.post('/', (req, res) => {
    console.log('--- Webhook Masuk! ---');
    
    // Log Header untuk melihat signature/key
    console.log('Headers:', req.headers);
    
    // Log Body/Data yang dikirim Sekalipay
    console.log('Payload:', JSON.body);

    // Kirim respon 200 OK agar Sekalipay tahu data sudah diterima
    res.status(200).send('Webhook Received');
});

// Jalankan Server
app.listen(PORT, () => {
    console.log(`Server lokal berjalan di http://localhost:${PORT}`);
    console.log(`Pastikan Dev Tunnel diarahkan ke port ${PORT}`);
});