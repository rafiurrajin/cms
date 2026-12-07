import { createSignal, createMemo, Show, For, Errored, Loading } from 'solid-js'
import Errsrc from './common/errscr';
import Loadsrc from './common/loadscr';
import { Statechange } from './test/statechange';
import type { SourceAccessor } from 'solid-js'

type view = 'prof'|'exm'|'pay'|'att'
type ser_res = {
    prof :{id: number, name: string, phone: string}
    exm  :{name: string, total: number, date: string, status: 'present'|'absent', obtain: number}[]
    att :{date: string, status: 'present'|'absent'}[]
    pay :{name:string, amount:number, start_date:string, end_date:string, status:'paid'|'unpaid'}[]
}

const std_fetch = async (view: view) => {
    const r = await fetch(`/api/std/${view}/d2e4be`);
    const d = await r.json();
    return d as ser_res[view];
}

const Std = () => {
    const [view, setview] = createSignal<view>('prof')
    const data = createMemo(() => std_fetch(view()))

    return(<>
        <Statechange defpos='br' setst={setview as any} list={['prof','att','pay','exm']} name='stdview'/>
        <Errored fallback={(err, _res) => <Errsrc msg={String(err)}/>}>
            <Loading on={view()} fallback={<Loadsrc/>}>
                <Show when={view() === 'prof'}><View_prof pr={data as any} /></Show>
                <Show when={view() === 'exm'}><View_exm pr={data as any} /></Show>
                <Show when={view() === 'att'}><View_att pr={data as any} /></Show>
                <Show when={view() === 'pay'}><View_pay pr={data as any} /></Show>
            </Loading>
        </Errored>
    </>)
}

const View_prof = (props:{pr: SourceAccessor<ser_res['prof']>}) => {
    const pr = createMemo(() => props.pr())
    return(<>
        <h1>ID : {pr().id}</h1>
        <h2>Name : {pr().name}</h2>
        <h3>Phone: {pr().phone}</h3>
        <p>{JSON.stringify(pr())}</p>
        {/* <For each={Object.keys(pr().prof)}>{
            (u) => <h3>{u} : {(pr().prof as any)[u]}</h3>    
        }</For> */}
    </>)
}

const View_exm = (props:{pr: SourceAccessor<ser_res['exm']>}) => {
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

const View_att = (props:{pr: SourceAccessor<ser_res['att']>}) => {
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

const View_pay = (props:{pr: SourceAccessor<ser_res['pay']>}) => {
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