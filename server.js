
import express from 'express';
import cors from 'cors';
import http from 'http';
import reviewsRouter from './routes/reviews.js';

const agent = new http.Agent({ keepAlive: true });

try {
    const app = express();
    const port = 5000;

    app.use(express.json());
    app.use(cors());

    app.use('/api', reviewsRouter);

    const server = app.listen(port, () => {
        console.log(`API server listening at http://localhost:${port}`);
    });
    server.timeout = 3600000; // 60 minutes
    server.keepAliveTimeout = 3600000; // 60 minutes
    server.headersTimeout = 3600000; // 60 minutes

} catch (err) {
    console.error("Failed to start the server:", err);
}
