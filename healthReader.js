const fs = require('fs').promises;
const path = require('path');

async function readHealthData() {
	const filePath = path.join(__dirname, 'data', 'health-metrics.json');
	try {
		const data = await fs.readFile(filePath, 'utf-8');
		let jsonData;
		try {
			jsonData = JSON.parse(data);
		} catch (parseErr) {
			console.error('Error: Invalid JSON format in health-metrics.json');
			process.exit(1);
		}
		if (!jsonData.metrics || !Array.isArray(jsonData.metrics)) {
			throw new Error('Expected a "metrics" array in health-metrics.json');
		}
		return {
			totalHealthEntries: jsonData.metrics.length
		};
	} catch (err) {
		if (err.code === 'ENOENT') {
			throw new Error('health-metrics.json file not found');
		} else {
			throw new Error('Error reading health-metrics.json: ' + err.message);
		}
	}
}

module.exports = { readHealthData };
