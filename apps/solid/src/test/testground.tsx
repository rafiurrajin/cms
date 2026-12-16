import { Statechange } from './statechange';
import { Show, createSignal } from 'solid-js';
import Errsrc from '../common/errscr';
import Loadsrc from '../common/loadscr';

const TestGround = () => {
    const [getview, setview] = createSignal('err');
    return (
        <>
            <Statechange
                defpos="br"
                setst={setview}
                list={['err', 'load']}
                name="testview"
            />
            <Show when={getview() === 'err'}>
                <Errsrc msg="boom" />
            </Show>
            <Show when={getview() === 'load'}>
                <Loadsrc />
            </Show>
        </>
    );
};

export default TestGround;
