const express = require("express");
const path = require("path");

const app = express();
const PORT = 4000;

// Tell Express to use the 'express.static' middleware
// to serve all files from the 'public' directory.
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (res, req) => {
	res.sendFile("index.html");
});

app.listen(PORT, () => {
	console.log("Hello You From", PORT);
});
