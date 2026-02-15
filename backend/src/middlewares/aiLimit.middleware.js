import User from "../models/auth.model.js";

export const checkAiLimit = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const now = new Date();
    const daysPassed =
      (now - user.aiUsageResetDate) / (1000 * 60 * 60 * 24);

    // Reset after 10 days
    if (daysPassed > 10) {
      user.aiUsageCount = 0;
      user.aiUsageResetDate = now;
      await user.save();
    }

    if (user.aiUsageCount >= 50) {
      return res.status(403).json({
        message: "Monthly AI limit reached. Try again after 10 days"
      });
    }

    req.aiUser = user; // attach user for later increment
    next();

  } catch (error) {
    console.error("AI Limit Error:", error);
    res.status(500).json({ message: "AI limit check failed" });
  }
};
