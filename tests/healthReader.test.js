const path = require('path');
const fs = require('fs').promises;
const { readHealthData } = require('../healthReader');

describe('healthReader.js', () => {
	const originalJsonPath = path.join(__dirname, '../data/health-metrics.json');
	const tempJsonPath = path.join(__dirname, '../data/health-metrics_temp.json');

	afterEach(async () => {
		// Restore original file if it was renamed
		try {
			await fs.rename(tempJsonPath, originalJsonPath);
		} catch (e) {}
	});

	test('reads valid JSON and returns expected structure', async () => {
		const result = await readHealthData();
		expect(result).toHaveProperty('totalHealthEntries');
		expect(typeof result.totalHealthEntries).toBe('number');
		expect(result.totalHealthEntries).toBeGreaterThan(0);
	});

	test('throws error when JSON file is missing', async () => {
		// Rename the file to simulate missing file
		try {
			await fs.rename(originalJsonPath, tempJsonPath);
		} catch (e) {}
		await expect(readHealthData()).rejects.toThrow(/health-metrics.json file not found/);
	});
});
