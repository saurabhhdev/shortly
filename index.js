import express from 'express';
import urlRoute from './routes/urlRoutes.js';
import connectToMongoDB from './connect.js';
import URL from "./models/url.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(express.static('public'));

connectToMongoDB('mongodb://localhost:27017/myurlshortner')
    .then(() => console.log('mongo db connected'));

app.use('/url', urlRoute);

app.get("/:shortId", async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timeStamp: Date.now(),
                },
            },
        }
    );
    if (!entry) return res.status(404).send("Short URL not found");
    res.redirect(entry.redirectURL);
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});