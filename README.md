# Hostel Management System

A Node.js and MySQL based web application for managing hostel operations.

## Prerequisites
Before running this project, make sure you have the following installed:
1. [Node.js](https://nodejs.org/)
2. [MySQL Server](https://dev.mysql.com/downloads/mysql/)

## Installation & Setup

**1. Clone the repository and navigate into the folder**
\`\`\`bash
git clone <your-github-repo-url>
cd hostel_management_project_full
\`\`\`

**2. Install Dependencies**
Instead of a \`requirements.txt\`, Node.js uses \`package.json\`. Run this command to install all the necessary packages (Express, MySQL2, CORS):
\`\`\`bash
npm install
\`\`\`

**3. Database Setup**
- Open MySQL and execute the SQL queries found in \`database.sql\` to create the \`hostel_db\` database and all required tables.
- If your MySQL password is not \`123\`, update the database credentials in \`server.js\` (lines 11-16):
\`\`\`javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123', // Change this to your MySQL password
    database: 'hostel_db'
});
\`\`\`

**4. Start the Server**
\`\`\`bash
node server.js
\`\`\`

**5. Access the Application**
Open your web browser and go to:
[http://localhost:3000](http://localhost:3000)
