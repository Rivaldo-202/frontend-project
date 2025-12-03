require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const bodyParser = require('body-parser');
const errorHandler = require('./middleware/errorHandler');
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));

// Connect to database
connectDB();

const app = express();
app.use(express.json());

// Body parser middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Enable CORS
app.use(cors());

// Routes
app.use('/api/activities', require('./routes/activities'));
app.use('/api/news', require('./routes/news'));
app.use('/api/registrations', require('./routes/registrations'));
app.use('/api/contacts', require('./routes/contacts'));

// Error handler
app.use(errorHandler);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'UKM LBUT API is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(process.env.PORT || 5000, () => {
 console.log("Server running on port", process.env.PORT || 5000);
});