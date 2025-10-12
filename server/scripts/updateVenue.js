const db = require('../config/database');

function updateVenue() {
    try {
        const stmt = db.prepare(
            "UPDATE classes SET venue = CASE WHEN class_name LIKE 'CS%' THEN 'Computer Lab' WHEN class_name LIKE 'BM%' THEN 'Business Hall' ELSE 'Lecture Hall' END"
        );
        stmt.run();

        console.log('Venue updated successfully');
        db.close();
    } catch (error) {
        console.error('Error updating venue:', error.message);
    }
}

updateVenue();
