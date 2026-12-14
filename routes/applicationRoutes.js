
const express = require("express");
const Application = require("../models/Application");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// Get logged-in job seeker's applications
router.get("/my", protect, authorize("jobseeker"), async (req, res) => {
    try {
        const applications = await Application.find({
            applicant: req.user.id
        }).populate(
            "job",
            "title description skills salary location"
        );

        res.json({
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
