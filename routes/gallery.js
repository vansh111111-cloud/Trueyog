/* ========================================= */
/* TRUE YOG - GALLERY ROUTE */
/* ========================================= */

const express = require("express");
const router = express.Router();

/* ========================================= */
/* GALLERY PAGE */
/* ========================================= */

router.get("/gallery", (req, res) => {

    res.render("gallery", {
        title: "Gallery | TRUE YOG"
    });

});

/* ========================================= */
/* FUTURE READY: CATEGORY FILTER ROUTES (OPTIONAL)
/* ========================================= */

/*
router.get("/gallery/:category", (req, res) => {

    const category = req.params.category;

    res.render("gallery", {
        title: `${category} Gallery | TRUE YOG`,
        category
    });

});
*/

module.exports = router;
