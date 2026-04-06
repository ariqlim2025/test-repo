const express = require('express');
const router = express.Router();

const bookmarkController = require('../controller/bookmarksController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware.isLoggedIn); // authentication -- check if it is the actual user 

// get route to display bookmark events
router.get('/', bookmarkController.getBookmarks);

// post route to create bookmark
router.post('/toggle', bookmarkController.toggleBookmark);

// post route to update bookmark event information(reminder date & note)
router.post('/update', bookmarkController.updateBookmark); 

// post route to delete bookmarks 
router.post('/clear', bookmarkController.clearAllBookmarks); 

// post route to delete a bookmark
router.post('/clearOne', bookmarkController.clearABookmark);

module.exports = router;