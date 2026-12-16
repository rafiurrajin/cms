export type who =
    | { type: 'anon' }
    | { type: 'student'; s_id: string }
    | { type: 'institute'; i_id: string };
