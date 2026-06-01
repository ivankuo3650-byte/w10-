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

app.use((req, res, next) => {
    console.log('Request:', req.method, req.url);
    next();
});

// Serve specific versions
app.use('/v2', express.static(path.join(__dirname, 'v2')));
app.use('/v3', express.static(path.join(__dirname, 'v3')));
app.use('/handoff', express.static(path.join(__dirname, 'handoff')));
app.use('/public', express.static(path.join(__dirname, 'public')));

// Commission route
app.get('/commission', (req, res) => {
    const filePath = path.join(__dirname, 'commission.html');
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading commission.html:', err);
            return res.status(500).send('Error loading page');
        }
        res.type('html').send(data);
    });
});

// Default to v3 for the root if needed, or keep existing index.html
app.use(express.static(__dirname));

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

// API endpoint to handle form submission
app.post('/api/submit', (req, res) => {
    const data = req.body;
    console.log('Received submission data:', data);

    if (!data.project_type || !data.hci_pain) {
        console.error('Validation failed: missing project_type or hci_pain');
        return res.status(400).json({ error: 'Invalid submission data' });
    }

    const newSubmission = {
        id: Date.now().toString(),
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

// Game page route
app.get('/game/:id', (req, res) => {
    const filePath = path.join(__dirname, 'game.html');
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading game.html:', err);
            return res.status(500).send('Error loading game');
        }
        res.type('html').send(data);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`- Version 2.0: http://localhost:${PORT}/v2`);
    console.log(`- Version 3.0: http://localhost:${PORT}/v3`);
});
