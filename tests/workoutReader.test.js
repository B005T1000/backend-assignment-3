const path = require('path');
const fs = require('fs');
const { readWorkoutData } = require('../workoutReader');

describe('workoutReader.js', () => {
	const originalCsvPath = path.join(__dirname, '../data/workouts.csv');
	const tempCsvPath = path.join(__dirname, '../data/workouts_temp.csv');

	afterEach(() => {
		// Restore original file if it was renamed
		if (fs.existsSync(tempCsvPath)) {
			fs.renameSync(tempCsvPath, originalCsvPath);
		}
	});

	test('reads valid CSV and returns expected structure', async () => {
		const result = await readWorkoutData();
		expect(result).toHaveProperty('totalWorkouts');
		expect(result).toHaveProperty('totalMinutes');
		expect(typeof result.totalWorkouts).toBe('number');
		expect(typeof result.totalMinutes).toBe('number');
		expect(result.totalWorkouts).toBeGreaterThan(0);
	});

	test('throws error when CSV file is missing', async () => {
		// Rename the file to simulate missing file
		if (fs.existsSync(originalCsvPath)) {
			fs.renameSync(originalCsvPath, tempCsvPath);
		}
		await expect(readWorkoutData()).rejects.toThrow(/workouts.csv file not found/);
	});
});