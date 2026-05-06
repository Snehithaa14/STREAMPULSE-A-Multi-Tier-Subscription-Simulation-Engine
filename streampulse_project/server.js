const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());

app.use(express.static(path.join(__dirname, 'public')));

// Simulate subscription-based content
function getContent(plan) {
    if (plan === "basic") return ["Video 1"];
    if (plan === "standard") return ["Video 1", "Video 2"];
    if (plan === "premium") return ["Video 1", "Video 2", "Video 3"];
    return [];
}

// API for content
app.get('/content', (req, res) => {
    const plan = req.query.plan || "basic";
    res.json({ plan, content: getContent(plan) });
});

app.listen(3000, () => {
    console.log("StreamPulse server running at http://localhost:3000");
});
