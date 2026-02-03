require('dotenv').config();
const { readWorkoutData } = require('./workoutReader');
const { readHealthData } = require('./healthReader');

async function main() {
    const userName = process.env.USER_NAME;
    const weeklyGoal = parseFloat(process.env.WEEKLY_GOAL);
    if (!userName || isNaN(weeklyGoal)) {
        console.error('Error: USER_NAME or WEEKLY_GOAL not set in .env file.');
        process.exit(1);
    }

    try {
        const [workoutSummary, healthSummary] = await Promise.all([
            readWorkoutData(),
            readHealthData()
        ]);

        console.log(`Hello, ${userName}! Here is your weekly health and workout summary:`);
        console.log(`- Total health entries: ${healthSummary.totalHealthEntries}`);
        console.log(`- Total workouts: ${workoutSummary.totalWorkouts}`);
        console.log(`- Total workout minutes: ${workoutSummary.totalMinutes}`);

        if (workoutSummary.totalMinutes >= weeklyGoal) {
            console.log(`Congratulations! You have met your weekly goal of ${weeklyGoal} workout minutes!`);
        } else {
            const remaining = weeklyGoal - workoutSummary.totalMinutes;
            console.log(`You need ${remaining} more workout minutes to reach your weekly goal of ${weeklyGoal}. Keep going!`);
        }
    } catch (err) {
        console.error('An error occurred while processing your data:', err.message);
        process.exit(1);
    }
}

main();