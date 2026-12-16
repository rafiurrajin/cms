import { createSignal, For } from 'solid-js';
import type { Setter } from 'solid-js';

const poslist = ['tl', 'tr', 'bl', 'br'];

const divstyle = {
    Position: 'fixed',
    'background-color': 'grey',
    outline: 'black 2px solid',
};

const posstlye = {
    tl: { top: '0', left: '0' },
    tr: { top: '0', right: '0' },
    bl: { bottom: '0', left: '0' },
    br: { bottom: '0', right: '0' },
};

const Statechange = (props: {
    name: string;
    list: string[];
    setst: Setter<string>;
    defpos: string;
}) => {
    const [getpos, setpos] = createSignal(props.defpos);
    return (
        <>
            <div style={{ ...divstyle, ...(posstlye as any)[getpos()] }}>
                <p>State change : {props.name}</p>
                <For each={props.list}>
                    {(x) => <button onClick={() => props.setst(x)}>{x}</button>}
                </For>
                <br />
                <For each={poslist}>
                    {(x) => <button onClick={() => setpos(x)}>{x}</button>}
                </For>
            </div>
        </>
    );
};

export { Statechange };
