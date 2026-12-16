/* This file will list the primitives */

export type inst = {
    id: number;
    pass: string;
    name: string;
};

export type std = {
    id: number;
    pass: string;
    name: string;
    prof: string;
};

export type batch = {
    id: number;
    name: string;
    inst_fk: number;
};

export type enroll = {
    id: number;
    batch_fk: number;
    std_fk: number;
};

export type exm = {
    id: number;
    name: string;
    date: string;
    total: string;
    batch_fk: number;
};

export type exm2 = {
    id: number;
    status: 'present' | 'absent';
    obtain: number;
    exm_fk: number;
    enroll_fk: number;
};

export type att = {
    id: number;
    date: string;
    batch_fk: number;
};

export type att2 = {
    id: number;
    status: 'present' | 'absent';
    att_fk: number;
    enroll_fk: number;
};

export type pay = {
    id: number;
    name: string;
    start_date: string;
    end_date: string;
    amount: number;
    batch_fk: number;
};

export type pay2 = {
    id: number;
    status: 'paid' | 'unpaid';
    pay_fk: number;
    enroll_fk: number;
};
