const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {

    res.json({
        message: "SPORIFY API Routes Working"
    });

});

module.exports = router;