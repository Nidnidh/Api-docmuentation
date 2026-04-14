const express = require('express')
const bookRoutes = require( './routes/book.js');
const app = express();



app.use(express.json())


app.use('/', bookRoutes)


const port = 3000;
app.listen(port, () => {
     console.log(`Example app listening on port ${port}`);
});
