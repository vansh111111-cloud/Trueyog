require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
const homeRoute = require("./routes/home");
const aboutRoute = require("./routes/about");
const classesRoute = require("./routes/classes");
const galleryRoute = require("./routes/gallery");
const contactRoute = require("./routes/contact");

const privacyRoute = require("./routes/privacy");
const termsRoute = require("./routes/terms");
const sitemapRoute = require("./routes/sitemap");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// ===============================
// View Engine Configuration
// ===============================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ===============================
// Static Files
// ===============================
app.use(express.static(path.join(__dirname, "public")));

// ===============================
// Routes
// ===============================

// Home
app.use("/", homeRoute);
app.use("/", aboutRoute);
app.use("/", classesRoute);
app.use("/", galleryRoute);
app.use("/", contactRoute);
app.use("/privacy", privacyRoute);
app.use("/terms", termsRoute);
app.use("/sitemap", sitemapRoute);

// ===============================
// 404 Page
// ===============================

// 404 Page
app.use((req, res) => {
    res.status(404).render("404", {
        title: "404 - Page Not Found | TRUE YOG"
    });
});
// ===============================
// Start Server
// ===============================
app.listen(PORT, () => {
    console.log(`
===========================================
🧘 Premium Yoga Website Server Started
===========================================

🌐 Local URL : http://localhost:${PORT}
📁 View Engine : EJS
📂 Static Folder : public/

===========================================
`);
});
