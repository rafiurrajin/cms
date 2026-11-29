import express from "express";
import { db_close } from "./stmt.ts";
const app = express();

import './ddl.ts';
import * as hand from "./handler.ts";

app.use(express.json());

app.get('/api/',hand._test_inst)

app.get('/api/inst/:inst_id',hand.get_batch);

app.get('/api/std/:batchid',hand.get_std);

app.get('/api/exm/:batchid',hand.get_exm);

app.get('/api/att/:batchid',hand.get_att);

app.get('/api/pay/:batchid',hand.get_pay);

app.get('/api/exm2/:exmid',hand.get_exm2);

app.get('/api/att2/:attid',hand.get_att2);

app.get('/api/pay2/:payid',hand.get_pay2);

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
