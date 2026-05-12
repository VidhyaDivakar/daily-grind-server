### Express Lab 1 Reflection - Daily Grind Server

### Diffrence between res.send () and res.sendFile()

`res.send()` is used to directly send data or text to the browser. Like strings, arrays, objects, HTML text etc.

Example: res.send("Hello") 	res.send(users)

`res.sendFile()` is used when we want to send an actual file like an HTML page.

Example: res.sendFile(path.join(__dirname, 'public', 'index.html'))

### Why path module is necessary

The `path` module helps to create the correct full file path safely.

Example: path.join(__dirname, 'public', 'index.html')

`path.join()` makes the path reliable and works properly across systems like Windows and Mac.

If we directly write: 'public/index.html' it may fail because Node.js may look from a different folder depending on where the server is started.

### How would you add a third page (e.g., a menu page) to this server? What steps would you take?

Step 1: Create a new file inside public named "menu.html"

Step2: Add a new route in Express

**app**.get(**'/menu'**, (**req**, **res**) => {
res**.**sendFile(**path**.join(**__dirname**, **'public'**, **'menu.html'**));
});

Step3: Run the server and open

http://localhost:3000/menu
