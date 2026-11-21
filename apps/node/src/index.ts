import express from "express";
import type { Request, Response } from "express";
const app = express();
import db from "./dbsetup.ts";

app.use(express.json());

app.get('/api',(_req: Request, res: Response) => {
    res.json({"message" : "Hello Mahfuz"});
})


app.use((_req, res) => {
    res.json("You messed up big time")
})

const server = app.listen(3000, () => console.log("running on http://localhost:3000"));

const _f_close = () => {
    server.close(() => {
        db.close()
        console.log("The End!")
        process.exit(0);    
    })
}

process.on('SIGINT',_f_close);
process.on('SIGTERM',_f_close);
