const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const connectDB = require('../connect/connect');
const taskRoutes = require('../routes/routes');
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI);
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
