
import express from 'express';
import { scrapeReviews } from '../services/scraper.js';
import { summarizeReviews } from '../services/summarizer.js';

const router = express.Router();

router.post('/scrape_reviews', async (req, res) => {
    const { app_id } = req.body;

    if (!app_id) {
        return res.status(400).json({ error: "No 'app_id' provided" });
    }

    try {
        const reviews = await scrapeReviews(app_id);
        if (reviews.length === 0) {
            return res.status(404).json({ error: "No reviews found for this app ID" });
        }
        return res.status(200).json(reviews);
    } catch (error) {
        console.error(`An error occurred during review scraping: ${error.message}`);
        return res.status(500).json({ error: "An internal server error occurred" });
    }
});

router.post('/summarize_reviews', async (req, res) => {
    const reviews = req.body;

    if (!Array.isArray(reviews) || reviews.length === 0) {
        return res.status(400).json({ error: "No reviews provided in the request body" });
    }

    try {
        const summary = await summarizeReviews(reviews);
        return res.status(200).json({ summary });
    } catch (error) {
        console.error(`An error occurred during summarization: ${error.message}`);
        return res.status(500).json({ error: "An internal server error occurred while summarizing reviews.", details: error.message });
    }
});

export default router;
