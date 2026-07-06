/* ========================================= */
/* TRUE YOG - ABOUT ROUTE */
/* ========================================= */

const express = require("express");
const router = express.Router();

/* ========================================= */
/* ABOUT PAGE */
/* ========================================= */

router.get("/about", (req, res) => {

    res.render("about", {
        title: "About TRUE YOG | Yoga, Wellness & Mindfulness",
        page: "about"
    });

});

module.exports = router;
