const connectToMongo=require('./db'); //this imports the function from db.js and connects the app to mongodb
const express = require('express'); //this creates server apis routes
const cors = require('cors');

connectToMongo(); //this runs the mongoDB connection function
// this function connects to mongodb and prints mongo connected

const app = express(); //creats express app
const port = 3000;

app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

app.use('/api/auth',require('./routes/auth'))
app.use('/api/tasks',require('./routes/tasks'))

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
