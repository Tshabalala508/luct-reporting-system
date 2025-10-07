# TODO: Add Downloadable Excel Everywhere Needed

## Server Side
- [x] Add exportRatingsToExcel function to server/controllers/ratingController.js
- [x] Add exportFeedbackToExcel function to server/controllers/feedbackController.js
- [x] Add exportUsersToExcel function to server/controllers/userController.js
- [x] Add /export/excel route to server/routes/ratings.js
- [x] Add /export/excel route to server/routes/feedback.js
- [x] Add /export/excel route to server/routes/users.js

## Client Side
- [x] Add export buttons to Monitoring.jsx for Reports, Ratings, and Feedback tabs
- [x] Implement handleExportExcel functions for each tab in Monitoring.jsx

## Testing
- [x] Test Excel downloads from ReportsList (already exists)
- [x] Test Excel downloads from CourseList (already exists)
- [x] Test Excel downloads from ClassList (already exists)
- [x] Test Excel downloads from Monitoring tabs
