const express = require('express');
const redis = require('redis');

const app = express();
const PORT = process.env.PORT || 3000;

const client = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

client.on('error', (err) => console.error('Redis Client Error', err));

app.get('/', async (req, res) => {
    try {
        if (!client.isOpen) await client.connect();
        const visits = await client.get('visits');
        const newVisits = parseInt(visits || 0) + 1;
        await client.set('visits', newVisits);
        
        res.json({
            status: "success",
            message: "DevOps Visitor Counter API",
            database: "Redis",
            visitor_number: newVisits
        });
    } catch (err) {
        res.status(500).json({ status: "error", message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});