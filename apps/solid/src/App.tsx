import { createSignal, Show } from 'solid-js';
import { Statechange } from './test/statechange';
import Std from './std';
import Login from './login';
import TestGround from './test/testground';

const App = () => {
    const [getme, setme] = createSignal('anon');
    const [_gettoken, _settoken] = createSignal('nothingyet');
    return (
        <>
            <Statechange
                name="mainview"
                list={['anon', 'std', 'test']}
                setst={setme}
                defpos={'bl'}
            />
            <Show when={getme() === 'test'}>
                <TestGround />
            </Show>
            <Show when={getme() === 'anon'}>
                <Login />
            </Show>
            <Show when={getme() === 'std'}>
                <Std />
            </Show>
        </>
    );
};

export default App;
