const express = require('express');
const bodyParser = require('body-parser');
const cloudinary = require("cloudinary");
const cors = require('cors');
const compression = require('compression')
const connectDB = require('./utils/database');
require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 5000;


const cookieParser = require('cookie-parser');


const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  'http://localhost:3003',
  'http://localhost:3004',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:5176',
  'https://cms-eazy.vercel.app',
  'https://theeazy.vercel.app'
];

connectDB();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})



app.use(compression())


app.use(
  cors({
    origin: function (origin, callback) {
      if (allowedOrigins.includes(origin) || !origin) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);


app.use(cookieParser());

app.use('/public', express.static('public'));
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Routes
const websiteRoutes = require('./routes/website.routes');
const authRoutes = require('./routes/auth.routes');
const cmsRoutes = require('./routes/cms.routes');

app.use('/api/v1/website', websiteRoutes);
app.use('/api/v1/cms', cmsRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});