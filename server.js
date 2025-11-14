const express = require("express");
const path = require("path");

const app = express();
const PORT = 4000;

// Tell Express to use the 'express.static' middleware
// to serve all files from the 'public' directory.
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
	res.sendFile("index.html");
});

app.get("/contact", (req, res) => {
	res.sendFile(path.join(__dirname, "public", "contact.html"));
});

app.listen(PORT, () => {
	console.log("Hello You From", PORT);
});
