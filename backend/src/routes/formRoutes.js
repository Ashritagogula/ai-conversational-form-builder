import express from "express";
import { generateForm } from "../services/formService.js";

const router = express.Router();

router.post("/generate", (req, res) => {
  try {

    const { prompt, conversationId } = req.body;

    const response = generateForm(prompt, conversationId);

    res.status(200).json(response);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
});

export default router;