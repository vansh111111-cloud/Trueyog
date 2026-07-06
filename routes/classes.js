/* ========================================= */
/* TRUE YOG - CLASSES ROUTE */
/* ========================================= */

const express = require("express");
const router = express.Router();

/* ========================================= */
/* CLASSES PAGE */
/* ========================================= */

router.get("/classes", (req, res) => {

    res.render("classes", {

        title: "Yoga Classes | TRUE YOG"

    });

});

/* ========================================= */
/* OPTIONAL: CLASS DETAILS (FUTURE READY) */
/* ========================================= */

// router.get("/classes/:slug", (req, res) => {
//     const slug = req.params.slug;

//     res.render("class-details", {
//         title: "Class Details | TRUE YOG",
//         slug
//     });
// });

module.exports = router;
