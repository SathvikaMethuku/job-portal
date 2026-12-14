
const express = require("express");
const mongoose = require("mongoose");
const Job = require("../models/Job");
const Application = require("../models/Application");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// Get employer's own jobs
router.get("/jobs", protect, authorize("employer"), async (req, res) => {
    try {
        const jobs = await Job.find({
            employer: req.user.id
        });

        res.json({
            jobs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get applicants for a particular job
router.get(
    "/jobs/:id/applicants",
    protect,
    authorize("employer"),
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid job ID"
                });
            }

            const job = await Job.findOne({
                _id: req.params.id,
                employer: req.user.id
            });

            if (!job) {
                return res.status(404).json({
                    message: "Job not found or access denied"
                });
            }

            const applications = await Application.find({
                job: req.params.id
            }).populate("applicant", "name email profile");

            res.json({
                applications
            });

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    }
);

module.exports = router;
