import shortid from 'shortid';
import URL from '../models/url.js';

async function handleGenerateNewShortURL(req, res) {
    const body = req.body;
    if (!body.url) return res.status(400).json({ error: 'url is required' });
    const shortID = shortid();
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    });

    return res.json({ id: shortID });
}

async function handleShowAnalytics(req, res) {
    const shortId = req.params.shortId;
    const entry = await URL.findOne({ shortId });
    if (!entry) return res.status(404).json({ error: 'URL not found' });

    return res.json({
        totalClicks: entry.visitHistory.length,
        analytics: entry.visitHistory,
    });
}

async function handleGetAllURLs(req, res) {
    const allUrls = await URL.find({}).sort({ createdAt: -1 });
    return res.json(allUrls);
}

export { handleGenerateNewShortURL, handleShowAnalytics, handleGetAllURLs };

