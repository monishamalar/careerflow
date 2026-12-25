
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Application = require("../models/Application");

// Only these fields may come from the client
const pick = (body) => Object.fromEntries(
  ["location", "jobType", "status", "notes"].filter((k) => k in body).map((k) => [k, body[k]])
);

// Validate required fields
const validateApplication = (body) => {
  if (!body.companyName || !body.companyName.trim()) {
    return "Company name is required.";
  }

  if (!body.jobRole || !body.jobRole.trim()) {
    return "Job role is required.";
  }

  return null;
};

// Check duplicate company and job role
const findDuplicate = async (user, companyName, jobRole, excludeId = null) => {
  const query = {
    user,
    companyName: companyName.trim(),
    jobRole: jobRole.trim()
  };

  if (excludeId) {
    query._id = { $ne: excludeId };
  }

  return Application.findOne(query).collation({
    locale: "en",
    strength: 2
  });
};

const topValue = (applications, key) => {
  const counts = new Map();

  applications.forEach((application) => {
    const value = String(application[key] || "").trim();
    if (!value) return;
    const normalized = value.toLowerCase();
    const current = counts.get(normalized) || { label: value, count: 0 };
    current.count += 1;
    counts.set(normalized, current);
  });

  return [...counts.values()].sort((a, b) => b.count - a.count)[0]?.label || null;
};

// Handle errors consistently
const handleError = (res, error) => {
  if (error.code === 11000) {
    return res.status(409).json({
      message: "This company and job role combination already exists."
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: error.message
    });
  }

  return res.status(500).json({
    message: "Something went wrong. Please try again."
  });
};

// Career insights derived from the user's dashboard applications
router.get("/insights", async (req, res) => {
  try {
    const applications = await Application.find({ user: req.userId }).lean();
    const statusCounts = applications.reduce((counts, application) => {
      counts[application.status] = (counts[application.status] || 0) + 1;
      return counts;
    }, {});
    const total = applications.length;
    const active = (statusCounts.Applied || 0) + (statusCounts.Interview || 0);
    const interviewRate = total ? Math.round(((statusCounts.Interview || 0) / total) * 100) : 0;
    const successRate = total ? Math.round(((statusCounts.Selected || 0) / total) * 100) : 0;

    let nextAction = "Add your first application to begin building career insights.";
    if (statusCounts.Interview) {
      nextAction = "Prepare for your interviews and update their status after each conversation.";
    } else if (statusCounts.Applied) {
      nextAction = "Follow up on your applied roles and update their status when you hear back.";
    } else if (statusCounts.Selected) {
      nextAction = "Review your successful applications and identify the patterns behind them.";
    } else if (total) {
      nextAction = "Add a few more applications to identify a clearer career pattern.";
    }

    res.status(200).json({
      total,
      active,
      interviewRate,
      successRate,
      statusCounts,
      topRole: topValue(applications, "jobRole"),
      topLocation: topValue(applications, "location"),
      topJobType: topValue(applications, "jobType"),
      nextAction
    });
  } catch (error) {
    handleError(res, error);
  }
});

// 1. Get all applications
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find({ user: req.userId }).sort({
      createdAt: -1
    });

    res.status(200).json(applications);
  } catch (error) {
    handleError(res, error);
  }
});

// 2. Add application
router.post("/", async (req, res) => {
  try {
    const validationError = validateApplication(req.body);

    if (validationError) {
      return res.status(400).json({
        message: validationError
      });
    }

    const companyName = req.body.companyName.trim();
    const jobRole = req.body.jobRole.trim();

    const duplicate = await findDuplicate(req.userId, companyName, jobRole);

    if (duplicate) {
      return res.status(409).json({
        message: "This company and job role combination already exists."
      });
    }

    const newApplication = new Application({
      ...pick(req.body),
      user: req.userId,
      companyName,
      jobRole
    });

    const savedApplication = await newApplication.save();

    res.status(201).json(savedApplication);
  } catch (error) {
    handleError(res, error);
  }
});

// 3. Update application
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid application ID."
      });
    }

    const validationError = validateApplication(req.body);

    if (validationError) {
      return res.status(400).json({
        message: validationError
      });
    }

    const companyName = req.body.companyName.trim();
    const jobRole = req.body.jobRole.trim();

    const duplicate = await findDuplicate(
      req.userId,
      companyName,
      jobRole,
      req.params.id
    );

    if (duplicate) {
      return res.status(409).json({
        message: "This company and job role combination already exists."
      });
    }

    const updatedApplication = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      {
        ...pick(req.body),
        companyName,
        jobRole
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        message: "Application not found."
      });
    }

    res.status(200).json(updatedApplication);
  } catch (error) {
    handleError(res, error);
  }
});

// 4. Delete application
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid application ID."
      });
    }

    const deletedApplication = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!deletedApplication) {
      return res.status(404).json({
        message: "Application not found."
      });
    }

    res.status(200).json({
      message: "Application deleted successfully."
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
