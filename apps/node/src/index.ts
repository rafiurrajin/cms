import db from './database/db';
import app from './routers/app';

const server = app.listen(3000, () =>
    console.log('running on http://localhost:3000')
);

const terminate = () => {
    server.close(() => {
        db.close();
        console.log('Its the end');
        process.exit(0);
    });
};

process.on('SIGINT', terminate);
process.on('SIGTERM', terminate);
