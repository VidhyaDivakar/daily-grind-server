const express = require('express');
const path = require('path'); // Node.js 'path' module
 
const app = express();
const port = 1739;
console.log("SERVER FILE RUNNING");

// Route for home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
//route for contact page
//__dirname is a special Node.js variable that always contains the absolute path to the directory where the currently executing script (server.js) is located.
app.get('/contact', (req, res) => {
      console.log("Contact route hit");
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

//To start the server

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});