const Event = require('../models/Event');
const Bookmark = require('../models/bookmark');

exports.toggleBookmark = async (req, res) => {
    try {
        const { eventId } = req.body;
        const userId = req.user.id;

        const eventData = await Event.findById(eventId);

        // checks if the event does not exist --> error message 
        if (!eventData) {  
            return res.redirect("/events/bookmarks?error=noEvent");
        }

        const existingBookmark = await Bookmark.findBookmark(userId, eventId);

        // checks if the bookmark already existed 
        if (existingBookmark) {         
            // if already bookmarked, a error message appears
            return res.redirect('/events/bookmarks?error=alreadyBookmarked');
        } else {                
            // if not, create bookmark 
            await Bookmark.addBookmark({
                userId: userId,
                eventId: eventId,
                note: '',
                reminderDate: null
            });
        }

        return res.redirect('/events/bookmarks');
    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating bookmark.");
    }
};

exports.getBookmarks = async (req, res) => {
    try {
        const userId = req.user.id;
        const { searchTitle, searchDate, error } = req.query;
        let errorMsg = ''

        const bookmarkRecords = await Bookmark.retrieveByUserId(userId);

        // error messages 
        if (error === 'noEvent') {
            errorMsg = 'Event not found';
        }
        else if (error === 'alreadyBookmarked') {
            errorMsg = 'This event has already been bookmarked';
        }
        else if (error === 'invalidReminder') {
            errorMsg = "Reminder date cannot be after the event date";
        }
        else if (error === 'nonExistDate') {
            errorMsg = 'Invalid reminder date';
        }
        else if (error === 'pastReminder') {
            errorMsg = 'Reminder cannot be in the past';
        }        
        else if (error === 'noteTooLong') {
            errorMsg = 'Note too long';
        }

        // get current date
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // get current date and time 
        const now = new Date();

        // list of bookmarks 
        const validBookmarks = [];

        for (let i = 0; i < bookmarkRecords.length; i++) {
            const bookmark = bookmarkRecords[i];
            const event = bookmark.eventId;

            // get event date
            let eventDate = new Date(event.date);
            eventDate.setHours(0, 0, 0, 0);

            // check if it is a upcoming event 
            if (eventDate >= today) {
                let keepBookmark = true;

                // filter result after bookmark search title 
                if (searchTitle) {
                    const titleLower = event.title.toLowerCase();
                    const searchLower = searchTitle.toLowerCase();

                    // if event title does not match search title 
                    if (titleLower.indexOf(searchLower) === -1) {
                        keepBookmark = false;
                    }
                }

                // filter result after bookmark search date 
                if (searchDate) {
                    const bookmarkDate = new Date(event.date).toISOString().split('T')[0];

                    // if event date does not match search date 
                    if (bookmarkDate !== searchDate) {
                        keepBookmark = false;
                    }
                }

                // if keepBookmark is true 
                if (keepBookmark) {
                    if (bookmark.reminderDate) {
                        const reminderTime = new Date(bookmark.reminderDate); // get reminder date
                        const diffMs = reminderTime - now; // find the difference in milliseconds 
                        const diffHours = diffMs / (1000 * 60 * 60); // convert to hours

                        // if reminder Time is due 
                        if (reminderTime <= now) {
                            bookmark.reminderDue = true;
                            bookmark.reminderLevel = 'due';
                        } 
                        // if reminder Time is within 24 hours
                        else if (diffHours <= 24) {
                            bookmark.reminderDue = false;
                            bookmark.reminderLevel = 'soon';
                        } 
                        // if reminder time is not within 24 hours 
                        else {
                            bookmark.reminderDue = false;
                            bookmark.reminderLevel = 'normal';
                        }
                    } else {
                        // no reminder set
                        bookmark.reminderDue = false;
                        bookmark.reminderLevel = 'none';
                    }

                    // valid bookmarks added  
                    validBookmarks.push(bookmark);
                }
            } else { 
                // if event has passed, delete bookmark
                await Bookmark.deleteBookmark(userId, event._id);
            }
        }

        // sort bookmark by reminder date 
        validBookmarks.sort((a, b) => {
            // check if bookmark has reminder date --> have - convert to date object, no - set to null
            const aReminder = a.reminderDate ? new Date(a.reminderDate) : null;
            const bReminder = b.reminderDate ? new Date(b.reminderDate) : null;

            // check if reminder date exist and if is overdue 
            const aDue = aReminder && aReminder <= now;
            const bDue = bReminder && bReminder <= now;

            // bookmark with overdue reminder date goes first 
            if (aDue && !bDue) return -1; // 
            if (!aDue && bDue) return 1;

            // bookmark with a earlier date goes first
            if (aReminder && bReminder) {
                return aReminder - bReminder;
            }

            // bookmark with reminder date first
            if (aReminder && !bReminder) return -1;
            if (!aReminder && bReminder) return 1;

            // no reminder date, keep order
            return 0;
        });

        return res.render('bookmarks', {
            bookmarks: validBookmarks,
            searchTitle: searchTitle || '',
            searchDate: searchDate || '',
            errorMsg: errorMsg || ''

        });
    } catch (err) {
        console.error(err);
        return res.status(500).send("Error fetching bookmarks.");
    }
};

exports.clearABookmark = async (req, res) => {
    try {
        const userId = req.user.id;
        const eventId = req.body.eventId;

        await Bookmark.deleteBookmark(userId, eventId);

        res.redirect('/events/bookmarks');
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Error clearing bookmark: ' + err.message);
    }
};

exports.clearAllBookmarks = async (req, res) => {
    try {
        const userId = req.user.id;

        await Bookmark.clearUserBookmarks(userId);

        res.redirect('/events/bookmarks');
    } catch (err) {
        console.error(err);
        res.status(500).send("Error clearing bookmarks: " + err.message);
    }
};

exports.updateBookmark = async (req, res) => {
    try {
        const userId = req.user.id;
        const { eventId, note, reminderDate } = req.body;

        // if note length too long --> error message 
        if (note && note.length > 300) {
            return res.redirect('/events/bookmarks?error=noteTooLong');
        }

        const eventData = await Event.findById(eventId);

        // if event does not exist --> error message  
        if (!eventData) {
            return res.redirect("/events/bookmarks?error=noEvent");
        }

        // if reminder date is set 
        if (reminderDate) {
            const selected = new Date(reminderDate); // get selected date, time 
            const now = new Date(); // get current date
            const eventDateTime = new Date(eventData.date); // get event date, time

            // check if reminder date is valid 
            if (isNaN(selected.getTime())) {
                return res.redirect("/events/bookmarks?error=nonExistDate");
            }

            // check if reminder is in the past 
            if (selected < now) {
                return res.redirect('/events/bookmarks?error=pastReminder');
            }

            // check for event start time 
            if (eventData.startTime) {
                const parts = eventData.startTime.split(':');
                if (parts.length >= 2) {
                    // set event time to hours and minutes 
                    eventDateTime.setHours(parseInt(parts[0]), parseInt(parts[1]), 0, 0);
                }
            } else {
                // no start time --> set to end of day
                eventDateTime.setHours(23, 59, 59, 999);
            }

            // check if reminder time is valid 
            if (selected > eventDateTime) {
                return res.redirect('/events/bookmarks?error=invalidReminder');
            }
        }

        await Bookmark.editBookmark(
            userId,
            eventId,
            note || '',
            reminderDate || null
        );

        return res.redirect('/events/bookmarks');
    } catch (err) {
        console.error(err);
        return res.status(500).send("Error updating bookmark.");
    }
};

