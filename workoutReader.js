const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

async function readWorkoutData() {
	const filePath = path.join(__dirname, 'data', 'workouts.csv');
	let workouts = [];
	try {
		await new Promise((resolve, reject) => {
			fs.createReadStream(filePath)
				.on('error', (err) => {
					if (err.code === 'ENOENT') {
						reject(new Error('workouts.csv file not found'));
					} else {
						reject(new Error('Error reading workouts.csv: ' + err.message));
					}
				})
				.pipe(csv())
				.on('data', (row) => {
					workouts.push(row);
				})
				.on('end', () => {
					resolve();
				})
				.on('error', (err) => {
					reject(new Error('Error parsing workouts.csv: ' + err.message));
				});
		});
	} catch (err) {
		throw err;
	}

	// Count total workouts
	const totalWorkouts = workouts.length;

	// Calculate total workout minutes using a basic for loop
	let totalMinutes = 0;
	for (let i = 0; i < workouts.length; i++) {
		const minutes = parseFloat(workouts[i].duration);
		if (!isNaN(minutes)) {
			totalMinutes += minutes;
		}
	}

	return {
		totalWorkouts,
		totalMinutes
	};
}

module.exports = { readWorkoutData };
