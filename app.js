const express = require('express');
const path = require('path');
const app = express();
const usersRouter = require("./routes/usersRouter");

// parse urlencoded bodies (form submissions)
app.use(express.urlencoded({ extended: true }));

// tell Express where our views live and which engine to use
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use("/", usersRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Express app listening on port ${PORT}!`);
});
