const express = require('express');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const cors = require('cors');

const connectDB = require('./configuration/connectionDB'); 
const roastRoute = require('./routes/roastRoute');
const subscribeRoute = require('./routes/subscribeRoute'); 

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/roast', roastRoute);
app.use('/api/subscribe', subscribeRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
