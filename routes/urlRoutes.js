import express from "express";
import { handleGenerateNewShortURL, handleShowAnalytics, handleGetAllURLs } from "../controllers/urlController.js";

const router = express.Router();

router.post('/', handleGenerateNewShortURL);
router.get('/', handleGetAllURLs);
router.get('/analytics/:shortId', handleShowAnalytics);

export default router;