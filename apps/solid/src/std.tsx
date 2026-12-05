import { createSignal, createEffect, Show, For } from 'solid-js'
import Errsrc from './common/errscr';
import Loadsrc from './common/loadscr';
import { Statechange } from './test/statechange';

const Std = () => {
    const [getview, setview] = createSignal('prof');
    return(<>
        <Statechange defpos='br' setst={setview} list={['prof']} name='stdview'/>
        <Show when={getview() === 'prof'}><View_prof/></Show>
    </>)
}

const View_prof = () => {
    const [getst, setst] = 
    createSignal<{data: {id: number, name: string, prof: object} | false, err: boolean, ready:boolean}>
    ({data:false, err:false, ready:false})
    createEffect(
        () => "Hi",
        () => {
            const r = async() => {
                try{
                    const r = await fetch('/api/std/prof');
                    const d = await r.json();
                    const s = {data: {...d[0], prof: JSON.parse(d[0].prof)}, err: false, ready: true};
                    setst(s);
                    console.log(s);
                } catch(err) {
                    console.error("Idk something went worng...");
                    console.error(err);
                }
            }
            r();
        }
    )
    return(<>
        <Show when={getst().ready === false}><Loadsrc/></Show>
        <Show when={getst().err === true}><Errsrc msg='Hey'/></Show>
        <Show when={getst().data}>{
            (x) => (<>
                <h1>ID : {x().id}</h1>
                <h2>Name : {x().name}</h2>
                <For each={Object.keys(x().prof)}>{
                    (u) => <h3>{u} : {(x().prof as any)[u]}</h3>    
                }</For>
            </>)
        }</Show>
        

    </>)
}

export default Std;