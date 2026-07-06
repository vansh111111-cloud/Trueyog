/* ========================================= */
/* TRUE YOG - CONTACT ROUTES */
/* ========================================= */

const express = require("express");

const router = express.Router();

/* ========================================= */
/* CONTACT PAGE */
/* ========================================= */

router.get("/contact", (req, res) => {

    res.render("contact", {

        title: "Contact | TRUE YOG"

    });

});

/* ========================================= */
/* CONTACT FORM */
/* ========================================= */

router.post("/contact", (req, res) => {

    const {

        name,
        phone,
        email,
        program,
        message

    } = req.body;

    console.log({

        name,
        phone,
        email,
        program,
        message

    });

    // Later:
    // Save to MongoDB
    // Send Email
    // Send WhatsApp Notification

    res.redirect("/contact");

});

module.exports = router;
