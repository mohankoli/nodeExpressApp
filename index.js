const app = require("./app");
const connectDB = require("./config/db");

const PORT = 8000;

/* Connect DB */
connectDB();

/* Start Server */
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});