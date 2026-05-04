import 'dotenv/config';
import bodyParser from 'body-parser';
import express from 'express';
import initWebRoutes from './route/web.js';

const app = express();
const port = process.env.PORT || 8088;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('./src/public'));
app.set('view engine', 'ejs');
app.set('views', './src/views');

initWebRoutes(app);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

