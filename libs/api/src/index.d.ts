type err = { err: true, msg: string }

import type * as T from './primitive'

export namespace inst{
    export type path = {id : number}
    export type req = never
    export type res = {inst:T.inst} | err
}



