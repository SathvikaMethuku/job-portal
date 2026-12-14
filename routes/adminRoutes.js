
const express = require("express");
const mongoose = require("mongoose");
const User = require("../models/User");
const Job = require("../models/Job");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// Get all users
router.get("/users", protect, authorize("admin"), async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.json({
            users
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get all jobs
router.get("/jobs", protect, authorize("admin"), async (req, res) => {
    try {
        const jobs = await Job.find().populate(
            "employer",
            "name email"
        );

        res.json({
            jobs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete a user
router.delete("/users/:id", protect, authorize("admin"), async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        if (req.params.id === req.user.id) {
            return res.status(400).json({
                message: "Admin cannot delete their own account"
            });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        await user.deleteOne();

        res.json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete a job
router.delete("/jobs/:id", protect, authorize("admin"), async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        await job.deleteOne();

        res.json({
            message: "Job deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
