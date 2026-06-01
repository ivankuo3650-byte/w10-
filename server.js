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

// Serve specific versions
app.use('/v2', express.static(path.join(__dirname, 'v2')));
app.use('/v3', express.static(path.join(__dirname, 'v3')));

// Default to v3 for the root if needed, or keep existing index.html
app.use(express.static(__dirname));

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

// API endpoint to handle form submission
app.post('/api/submit', (req, res) => {
    const data = req.body;

    if (!data || !data.visitor_info) {
        return res.status(400).json({ error: 'Invalid submission data' });
    }

    const newSubmission = {
        id: data.metadata ? data.metadata.project_id : Date.now(),
        ...data,
        received_at: new Date().toISOString()
    };

    // Read existing data
    let submissions = [];
    if (fs.existsSync(DATA_FILE)) {
        try {
            const fileContent = fs.readFileSync(DATA_FILE, 'utf8');
            submissions = JSON.parse(fileContent);
        } catch (err) {
            console.error('Error reading data file:', err);
        }
    }

    // Add new submission
    submissions.push(newSubmission);

    // Save back to file
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2));
        console.log('Submission saved locally:', newSubmission.id);
        res.status(200).json({ message: 'Success', id: newSubmission.id });
    } catch (err) {
        console.error('Error writing data file:', err);
        res.status(500).json({ error: 'Failed to save data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`- Version 2.0: http://localhost:${PORT}/v2`);
    console.log(`- Version 3.0: http://localhost:${PORT}/v3`);
});
