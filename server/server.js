const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/kanban')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB error:', err));

app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('Project Management Tool API - Kanban Board');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});