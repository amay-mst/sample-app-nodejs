const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json({
        message: "App running successfully",
        hostname: process.env.HOSTNAME || "unknown",
        region: process.env.AWS_REGION || "unknown",
        timestamp: new Date()
    });
});

app.get("/health", (req, res) => {
    res.status(200).send("OK");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

