import express from "express";
import { rawBodyJson } from "../middlewares/rawBody.middleware.js";
import { handleWebhook } from "../controllers/webhook.controller.js";

const router = express.Router();

router.post("/", rawBodyJson, handleWebhook);

export default router;
