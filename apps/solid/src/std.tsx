import { createSignal, createMemo, Show, For, Errored, Loading, createEffect } from 'solid-js'
import Errsrc from './common/errscr';
import Loadsrc from './common/loadscr';
import type { Accessor, Setter, SourceAccessor } from 'solid-js'

type view = 'exm'|'pay'|'att'
type fixprof = {id: number, name: string, phone: string}
type v3 = {
    exm  :{name: string, total: number, date: string, status: 'present'|'absent', obtain: number}[]
    att :{date: string, status: 'present'|'absent'}[]
    pay :{name:string, amount:number, start_date:string, end_date:string, status:'paid'|'unpaid'}[]
}
type onlyinst = {instid: number, instname: string};
type onlybatch = {batchid: number, batchname: string};
type ibpair = onlyinst & onlybatch;

type List = {instid: number, instname: string, batchs:{batchid: number, batchname: string}[]}

const view_fetch = async (view: view | null) => {
    if (view === null) return;
    const r = await fetch(`/api/std/${view}/d2e4be`);
    const d = await r.json();
    return d as v3[view];
}


async function sim_fetch<T = any>(end:string): Promise<T> {
    const r = await fetch(end)
    const d = await r.json()
    return d
}

function fake() : ibpair[]{
    return [
        {'instid':1,instname:'buet','batchid':1,'batchname':'cse'},
        {'instid':1,instname:'buet','batchid':2,'batchname':'eee'},
        {'instid':2,instname:'du','batchid':3,'batchname':'phy'},
        {'instid':2,instname:'du','batchid':4,'batchname':'che'},
    ]
}

const Std = () => {
    const [ib, setib] = createSignal<{instid: number|null, batchid: number|null}>({instid:null,batchid:null});
    const [view, setview] = createSignal<view | null>(null)

    // const RawFetch = createMemo(() => sim_fetch<ibpair[]>('/api/std/enrolls/d2e4be'))
    const RawFetch = createMemo(() => fake())

    const List = () => {
        const m = new Map<number,List>()
        for(const x of RawFetch()){
            if(!m.has(x.instid))
                m.set(x.instid,{instid: x.instid, instname:x.instname, batchs: [{batchid: x.instid, batchname: x.batchname}]})
            else
                m.get(x.instid)?.batchs.push({batchid: x.batchid, batchname: x.batchname})
        }
        return [...m.values()]
    }
    // const data = createMemo(() => view_fetch(view()))

    // createEffect(
    //     () => instList(),
    //     (z) => {
    //         if(z.size === 1) {
    //             if(z.) 
    //                 setib({inst: z[0].id,batch: z[0].batchList[0].id});
    //             else setib({inst: z[0].id, batch: null});
    //         }
    //     }
    // )

    // createEffect(
    //     () => List(), 
    //     (x) => {
    //         console.group("Rport of ib");
    //         console.table(x);
    //         console.groupEnd();
    //     }
    // )
    
    return(<>
        <Show when={List().length === 0}>
            <h2>You are not enrolled anywhere</h2>
        </Show>
        <Show when={List().length > 0}>
            {/* Select Institute */}
            <Show when={ib().instid === null}>
                <For each={List()}>{(x) => <button onClick={() => {
                    if(x.batchs.length === 1)
                        setib({instid: x.instid, batchid: x.batchs[0].batchid})
                    else
                        setib({instid: x.instid, batchid: null})
                }}>{x.instname}</button>}</For>
            </Show>
            {/* Select Batch */}
            <Show when={ib().instid !== null && ib().batchid === null}>
                <For each={List().find(x => x.instid === ib().instid)?.batchs}>
                {(x) => <button onClick={() => {
                    setib(old => ({...old, batchid: x.batchid}))
                }}>{x.batchname}</button>}</For>
            </Show>
            {/* Select View */}
            <Show when={ib().instid !== null && ib().batchid !== null}>
                <For each={['exm' , 'att' , 'pay'] as view[]}>
                {(x) => <button onClick={() => {
                    setview(x);
                }}>{x}</button>}</For>
            </Show>
        </Show>
        {/* <Errored fallback={(err, _res) => <Errsrc msg={String(err)}/>}>
            <Loading on={view()} fallback={<Loadsrc/>}>
                <Show when={view() === 'exm'}><View_exm pr={data as any} /></Show>
                <Show when={view() === 'att'}><View_att pr={data as any} /></Show>
                <Show when={view() === 'pay'}><View_pay pr={data as any} /></Show>
            </Loading>
        </Errored> */}
    </>)
}

const View_exm = (props:{pr: SourceAccessor<v3['exm']>}) => {
    const pr = createMemo(() => props.pr())
    return(<>
        <h1>Examlist</h1>
        <table>
           <thead>
                <tr><th>Name</th><th>Date</th><th>Total</th><th>Obtain</th></tr>
            </thead> 
            <tbody>
                <For each={pr()}>{
                    (u) => <tr><td>{u.name}</td><td>{u.date}</td><td>{u.total}</td><td>{u.status === 'absent' ? 'A' : u.obtain}</td></tr> 
                }</For>
            </tbody>
        </table>
    </>)
}

const View_att = (props:{pr: SourceAccessor<v3['att']>}) => {
    const pr = createMemo(() => props.pr())
    return(<>
        <h1>AttendenceList</h1>
        <table>
           <thead>
                <tr><th>Date</th><th>Status</th></tr>
            </thead> 
            <tbody>
                <For each={pr()}>{
                    (u) => <tr><td>{u.date}</td><td>{u.status}</td></tr> 
                }</For>
            </tbody>
        </table>
    </>)
}

const View_pay = (props:{pr: SourceAccessor<v3['pay']>}) => {
    const pr = createMemo(() => props.pr())
    return(<>
        <h1>PaymentList</h1>
        <table>
           <thead>
                <tr><th>Name</th><th>Amount</th><th>StartDate</th><th>EndDate</th><th>Status</th></tr>
            </thead> 
            <tbody>
                <For each={pr()}>{
                    (u) => <tr><td>{u.name}</td><td>{u.amount}</td><td>{u.start_date}</td><td>{u.end_date}</td><td>{u.status}</td></tr> 
                }</For>
            </tbody>
        </table>
    </>)
}

export default Std;