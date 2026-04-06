**Project Overview: Campaign Event Management System**

This is an Event Management System built using Node.js, Express, EJS, and MongoDB.

It allows users to:

* Register and log in securely  
* Create and manage events  
* RSVP or join waitlists  
* Bookmark events with notes and reminders  
* Manage their account

The system follows an MVC architecture (Model–View–Controller)

---

**Project Structure**

campus-event-platform/  
├── controllers/                 \# MVC Controllers (business logic)  
│   ├── accountController.js  
│   ├── bookmarksController.js  
│   ├── eventController.js  
│   ├── loginNRegisterController.js  
│   └── waitlistController.js  
│  
├── middleware/                  \# Authentication & custom middleware  
│   └── authMiddleware.js  
│  
├── models/                      \# MongoDB Mongoose models  
│   ├── User.js  
│   ├── Event.js  
│   └── bookmark.js  
│  
├── routes/                      \# Express route definitions  
│   ├── account.js  
│   ├── auth.js  
│   ├── bookmark.js  
│   ├── events.js  
│   └── waitlist.js  
│  
├── views/                       \# EJS templates (frontend)  
│   ├── index.ejs  
│   ├── login.ejs  
│   ├── register.ejs  
│   ├── account.ejs  
│   ├── bookmarks.ejs  
│   ├── create-event.ejs  
│   ├── event-details.ejs  
│   └── waitlist.ejs  
│  
├── data/                        \# (Optional) seed/mock data  
│   ├── wad1-project.users.json  
│   └── wad1-project.events.json  
├── server.js                    \# Entry point (Express app setup)  
├── config.env                   \# Environment variables  
├── package.json  
├── package-lock.json  
└── README.md

---

**How to set up the application**

1\. Extract the Project Files: 

* Unzip the submitted project folder

2\. Open the Project

* Open the project folder in VS Code

3\. Install Dependencies

* In the terminal, navigate to the project folder and run:  
  * npm install  
      
* This will install all required packages such as:  
  * express  
  * mongoose  
  * ejs  
  * bcrypt  
  * express-session  
  * dotenv

4\. Set Up MongoDB

* Option A: Local MongoDB  
  * Make sure MongoDB is installed and running locally  
* Option B: MongoDB Atlas  
  * Use your connection string

5.Setting up MongoDB Compass

* Create a database  
* Under the database, create 3 collections: users, events, bookmark  
* Upload “wad1-project.users.json” into the “users” collection  
* Upload “wad1-project.events.json” into the “events” collection

6\. Configure Environment Variables

* Access a file named config.env  
* Add your MongoDB connection string inside:  
  * DB=mongodb+srv://\<USERNAME\>:\<PASSWORD\>@\<CLUSTERADDRESS\>/\<DATABASENAME\>?retryWrites=true\&w=majority

---

**How to Run the Application**  
1\. Start the application

* In the terminal enter  
  * Option A: node [server.js](http://server.js)  
  * Option B (if using nodemon): nodemon [server.js](http://server.js)

(Note: Ensure MongoDB is running before starting the app)

2\. Open in Browser

* Go to: http://localhost:8080/login

3\. Usage Flow

* Register  
  * Create an account using an SMU email (@[smu.edu.sg](http://smu.edu.sg))/@(faculty name).[edu.sg](http://edu.sg)

	(Note: Email must end with smu.edu.sg for registration)

* Login  
  * Log in using your credentials

---

## **Usage**

1. Register for an account/login/delete account  
2. Browse events: View upcoming events hosted by other students  
3. Filter events based on dates/names to find an event in the main page  
4. RSVP or join the waitlist: RSVP for an event if the student is interested or join the waitlist if current number of students who had RSVP exceeded the event capacity  
5. Bookmark/Save interest to an event: Students who have undecided on whether to join the waitlist or RSVP to an event but is still considering it can save it to My Interests collection, where they can:  
- Add notes to interested events with reminder dates for students to work on   
- Search and filter saved, interested events

---

 **API Endpoints** 

* **Account Register & Login**  
  * GET /login \- render login page  
  * POST /login \- authenticate user and redirect to events page   
  * GET /logout \- log out and redirect to login page  
  * GET /register \- render register page  
  * POST /register \- create new account   
  * GET / \- get account information   
  * POST /update \- edit account details  
  * POST /delete \- delete account

* **Events**   
  * GET /details \- get all event posts  
  * POST /create \- create new event post  
  * POST /edit \- edit existing event post   
  * POST /delete \- delete posted events  
       
* **RSVP**  
  * POST /rsvp \- RSVP for an event  
  * POST /cancel-rsvp \- delete RSVP for an event

* **Waitlist**  
  * GET / \- get all waitlisted events  
  * POST /join \- join waitlist for an event   
  * POST /leave \- leave waitlist for an event

* **Bookmark**   
  * GET / \- get all bookmark events  
  * POST /toggle \- create bookmark   
  * POST /update \- edit notes and reminder date for bookmarked event   
  * POST /clear \- delete all bookmarks  
  * POST /clearOne \- delete a single bookmark

---

**Key Features**

* RSVP & waitlist management  
  * View attendee list  
  * View waitlist position 

* Bookmark Events  
  * Personal notes for each event  
  * Set reminder date and time for events not RSVP or waitlisted for  
  * View upcoming reminders 

* Password hashing using bcrypt

* Session-based authentication

* Account update & deletion with data cleanup

---

**Username & Password Details**

| Username | Password | Email |
| :---- | :---- | :---- |
| [jack.hughes](https://jack.hughes/) | ABL | jack.hughes@economics.smu.edu.sg |
| tate.mcrae | ABL | tate.mcrae.2025@business.smu.edu.sg |
| laufey | Likethemovies |  laufey@business.smu.edu.sg |
| manoj  | 123  | manoj@computing.smu.edu.sg |
| varshni  | varshni08 | ragavarshni.2025@computing.smu.edu.sg |
| gladys123  | 123 | gladys.kee.2025@smu.edu.sg |
| john1 | 123 | john.lim@smu.edu.sg |
| emily1 | 123 | emily.lim@business.smu.edu.sg |
| camille | 123 | camille@law.smu.edu.sg |

---

## **Database Schema**     

* **User**  
  * username: string  
  * role: string  
  * password: string  
  * email: string  
  * dateJoined: date  
  * notifications: \[(message:string), (isRead: boolean), (createdAt: date)\]

* **Event**  
  * title: string  
  * description: string  
  * date: date  
  * startTime: string  
  * endTime: string  
  * rsvpDeadline: date  
  * location: string  
  * organizer: objectId   
  * attendees: objectId  
  * maxAttendees: number  
  * updateAt: date 

* **Bookmark**  
  * userId: objectId   
  * eventId: objectId  
  * note: string  
  * reminderDate: date   
  * savedDate: date