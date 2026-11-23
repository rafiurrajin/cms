import express from "express";
import { db_close } from "./stmt.ts";
const app = express();

import './ddl.ts';
import { get_inst } from "./handler.ts";

app.use(express.json());

app.get('/api/:inst_id',get_inst);

const server = app.listen(3000, () => console.log("running on http://localhost:3000"));

const terminate = () => {
    server.close(() => {
        db_close()
        console.log("Its the end")
        process.exit(0);
    })
}

process.on('SIGINT',terminate);
process.on('SIGTERM',terminate);
