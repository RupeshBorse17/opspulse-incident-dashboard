require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// 1. Routes इम्पोर्ट करा
const incidentRoutes = require('./routes/incidentRoutes');

const app = express();

// 2. Middlewares (हे नेहमी Routes च्या वर असावेत)
app.use(cors());
app.use(express.json());

// 3. बेसिक चेक राऊट (सर्व्हर चालू आहे का पाहण्यासाठी)
app.get('/', (req, res) => {
  res.send('Server is running...');
});

// 4. Incident Routes सर्व्हरला जोडा
app.use('/api/incidents', incidentRoutes);

// 5. MongoDB कनेक्शन आणि सर्व्हर सुरू करा
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB Connection Error:', error.message);
  });
