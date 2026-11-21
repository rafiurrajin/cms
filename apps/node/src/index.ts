import express from "express";
import type { Request, Response } from "express";
const app = express();
import type { students_path, students_req_body, students_res_body } from '@cms/api'
import db from "./dbsetup.ts";

app.use(express.json());

app.get('/api',(_req: Request, res: Response) => {
    res.json({"message" : "Hello Mahfuz"});
})

db.exec('CREATE TABLE IF NOT EXISTS exm(id primary key);')

app.get<students_path,students_res_body,students_req_body>
('/api/student/:id', (_req, res) => {
    res.json({
        "win" : true,
        "prof" : "hello all",
        "att" : [
            {"date" : '22/22/22', "status" : 'present'}
        ] ,
        "pay" : [
            {'name' : 'monthly', 'amount' : 2, 'start' : '22' , "end": '22', "status" : 'paid'}
        ], 
        'exm' : [
            {'name':'f','date':'f','obtain':22,'total':222,'status':'present'}
        ]
    })
}) 

app.use((_req, res) => {
    res.json("You messed up big time")
})

app.listen(3000, () => console.log("running on http://localhost:3000"));
