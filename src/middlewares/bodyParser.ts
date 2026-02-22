import bodyParser from 'body-parser';

const jsonParser = bodyParser.json({ limit: '50mb' });
const urlencodedParser = bodyParser.urlencoded({ limit: '50mb', extended: true });

export { jsonParser, urlencodedParser };
