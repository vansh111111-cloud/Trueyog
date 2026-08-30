
/* ========================================= */
/* TRUE YOG - CONTACT ROUTES */
/* ========================================= */

const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

/* ========================================= */
/* HOSTINGER EMAIL CONFIGURATION */
/* ========================================= */

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: process.env.MAIL_SECURE === "true",

    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});


/* ========================================= */
/* CONTACT PAGE */
/* ========================================= */

router.get("/contact", (req, res) => {

    res.render("contact", {
        title: "Contact | TRUE YOG",
       success: req.query.success === "true"
    });

});


/* ========================================= */
/* CONTACT FORM */
/* ========================================= */

router.post("/contact", async (req, res) => {

    try {

        const {
            name,
            phone,
            email,
            program,
            message
        } = req.body || {};


        /* ================================= */
        /* VALIDATION */
        /* ================================= */

        if (!name || !phone || !email || !message) {

            return res.status(400).send(`
                <script>
                    alert("Please fill all required fields.");
                    window.location.href = "/contact";
                </script>
            `);

        }


        /* ================================= */
        /* SEND EMAIL */
        /* ================================= */

        await transporter.sendMail({

            from: `"TRUE YOG Website" <${process.env.MAIL_USER}>`,

            to: "info@trueyog.in",

            replyTo: email,

            subject: `New TRUE YOG Enquiry - ${name}`,

            html: `
                <div style="
                    font-family: Arial, sans-serif;
                    max-width: 650px;
                    margin: auto;
                    padding: 25px;
                    border: 1px solid #ddd;
                    border-radius: 15px;
                ">

                    <h2 style="color:#1F7A4C;">
                        🧘 TRUE YOG - New Enquiry
                    </h2>

                    <p>
                        A new enquiry has been submitted
                        through <strong>trueyog.in</strong>.
                    </p>

                    <hr>

                    <h3>Contact Details</h3>

                    <p>
                        <strong>Name:</strong> ${name}
                    </p>

                    <p>
                        <strong>Phone:</strong> ${phone}
                    </p>

                    <p>
                        <strong>Email:</strong> ${email}
                    </p>

                    <p>
                        <strong>Program:</strong>
                        ${program || "Not specified"}
                    </p>

                    <h3>Message</h3>

                    <div style="
                        background:#F6FCF8;
                        padding:15px;
                        border-radius:10px;
                        white-space:pre-wrap;
                    ">
                        ${message}
                    </div>

                    <hr>

                    <p style="color:#777;font-size:13px;">
                        Submitted from trueyog.in
                    </p>

                </div>
            `
        });


        console.log("✅ Contact enquiry sent to info@trueyog.in");


        /* ================================= */
        /* SUCCESS */
        /* ================================= */

        res.redirect("/contact?success=true");


    } catch (error) {

        console.error("❌ EMAIL ERROR:");
        console.error(error);

        res.status(500).send(`
            <script>
                alert("Unable to send your enquiry. Please try again.");
                window.location.href = "/contact";
            </script>
        `);

    }

});


module.exports = router;
