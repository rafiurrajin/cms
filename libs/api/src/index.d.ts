type err = { win: false, msg: string }

export type students_path = { id : number }
export type students_req_body = never
export type students_res_body = 
{ win: true, prof: string, att: std_att[], pay:std_pay[], exm: std_exm[] } | err 

type std_att = {
    date: string,
    status: 'present' | 'absent'
}

type std_pay = {
    name: string, 
    status: 'unpaid' | 'paid',
    amount: number,
    start: string,
    end: string
}

type std_exm = {
    name: string,
    status: 'present' | 'absent',
    date: string,
    total: number,
    obtain: number
}