const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'submissions.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

// API endpoint to handle form submission
app.post('/api/submit', (req, res) => {
    const { hci_needs, project_type } = req.body;

    if (!hci_needs || !project_type) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const newSubmission = {
        id: Date.now(),
        hci_needs,
        project_type,
        timestamp: new Date().toISOString()
    };

    // Read existing data
    let submissions = [];
    if (fs.existsSync(DATA_FILE)) {
        try {
            const data = fs.readFileSync(DATA_FILE, 'utf8');
            submissions = JSON.parse(data);
        } catch (err) {
            console.error('Error reading data file:', err);
        }
    }

    // Add new submission
    submissions.push(newSubmission);

    // Save back to file
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2));
        console.log('Submission saved:', newSubmission);
        res.status(200).json({ message: 'Success', id: newSubmission.id });
    } catch (err) {
        console.error('Error writing data file:', err);
        res.status(500).json({ error: 'Failed to save data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
