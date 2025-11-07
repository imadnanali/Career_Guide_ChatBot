import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import router from './routes/auth.route.js';
import promptRouter from './routes/prompt.route.js';


dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;
app.use(cors({ origin: 'http://localhost:5173' }));

const DbUrl = process.env.DB_URL || 'mongodb://localhost:27017/chatbot';
mongoose.connect(DbUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,

})
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.use(express.json());
app.use("/api/auth", router);
app.use("/api/user", promptRouter);
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});