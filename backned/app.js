require('dotenv').config();
const { log } = require('console')
const express = require('express');
const app = express();
const connectDB = require('./DB/connectDB');
const authRouter = require('./routes/authRouter')
const taskRouter = require('./routes/taskRouter')
const authMiddleware = require('./middleware/authMiddleware');
const errorHandlerMiddleware = require('./middleware/errorHandlerMiddleware');
const notFound = require('./middleware/notFound')
const cors = require('cors');

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174','https://your-frontend-name.vercel.app'],
    credentials: true
}));
app.use(express.json());
app.use('/api/v1/user', authRouter);
app.use('/api/v1/task', authMiddleware, taskRouter);
app.use(notFound);
app.use(errorHandlerMiddleware);
const port = process.env.PORT || 5000;
const start = async (port) => {
    try {
        await connectDB(process.env.MONGO_URI);
        log('Connected to DB....')
        app.listen(port, () => log(`running on http://localhost:${port}`));
    } catch (err) {
        log(err.message);
    }
}
start(port); 
