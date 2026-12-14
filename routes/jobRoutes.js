
const express = require("express");
const mongoose = require("mongoose");
const Job = require("../models/Job");
const Application = require("../models/Application");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// Get all jobs
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find()
            .populate("employer", "name email");

        res.json({
            jobs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get a single job
router.get("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const job = await Job.findById(req.params.id)
            .populate("employer", "name email");

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.json({
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Create a job
router.post("/", protect, authorize("employer"), async (req, res) => {
    try {
        const { title, description, skills, salary, location } = req.body;

        const job = await Job.create({
            title,
            description,
            skills,
            salary,
            location,
            employer: req.user.id
        });

        res.status(201).json({
            message: "Job created successfully",
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update a job
router.put("/:id", protect, authorize("employer"), async (req, res) => {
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

        const { title, description, skills, salary, location } = req.body;

        if (title !== undefined) job.title = title;
        if (description !== undefined) job.description = description;
        if (skills !== undefined) job.skills = skills;
        if (salary !== undefined) job.salary = salary;
        if (location !== undefined) job.location = location;

        await job.save();

        res.json({
            message: "Job updated successfully",
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete a job
router.delete("/:id", protect, authorize("employer"), async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            employer: req.user.id
        });

        if (!job) {
            return res.status(404).json({
                message: "Job not found or access denied"
            });
        }

        res.json({
            message: "Job deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Apply for a job
router.post("/:id/apply", protect, authorize("jobseeker"), async (req, res) => {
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

        const existingApplication = await Application.findOne({
            job: req.params.id,
            applicant: req.user.id
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "You have already applied for this job"
            });
        }

        const application = await Application.create({
            job: req.params.id,
            applicant: req.user.id,
            resume: req.body.resume
        });

        res.status(201).json({
            message: "Job application submitted successfully",
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
