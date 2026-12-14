// The Schema Glossary can be found in the main README.md at root

const ddl = `
CREATE TABLE IF NOT EXISTS i(
    id integer PRIMARY KEY ,
    phash text NOT NULL,
    name text NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS s(
    id integer PRIMARY KEY ,
    phone text NOT NULL,
    phash text NOT NULL,
    name text NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS c(
    id integer PRIMARY KEY ,
    name text NOT NULL,
    i_fk integer NOT NULL references i(id) 
        ON DELETE CASCADE
) STRICT; 

CREATE INDEX IF NOT EXISTS idx_c_i_fk ON c(i_fk);

CREATE TABLE IF NOT EXISTS en(
    id integer PRIMARY KEY ,
    prof text NOT NULL,
    c_fk integer NOT NULL references c(id)
        ON DELETE CASCADE,
    s_fk integer NOT NULL references s(id)
        ON DELETE CASCADE,
    UNIQUE(c_fk, s_fk)
) STRICT;

CREATE INDEX IF NOT EXISTS idx_en_s_fk ON en(s_fk);

CREATE TABLE IF NOT EXISTS x(
    id integer PRIMARY KEY ,
    name text NOT NULL,
    date text NOT NULL,
    total integer NOT NULL,
    c_fk integer NOT NULL references c(id)
        ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_x_c_fk on x(c_fk);

CREATE TABLE IF NOT EXISTS x2(
    id integer PRIMARY KEY ,
    status text NOT NULL,
    obtain integer NOT NULL,
    x_fk integer NOT NULL references x(id)
        ON DELETE CASCADE,
    en_fk integer NOT NULL references en(id)
        ON DELETE CASCADE,
    UNIQUE(x_fk, en_fk),
    CHECK (status IN ('present' , 'absent'))
) STRICT;

CREATE INDEX IF NOT EXISTS idx_x2_en_fk on x2(en_fk);

CREATE TABLE IF NOT EXISTS a(
    id integer PRIMARY KEY ,
    date text NOT NULL,
    c_fk integer NOT NULL references c(id)
        ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_a_c_fk on a(c_fk);

CREATE TABLE IF NOT EXISTS a2(
    id integer PRIMARY KEY ,
    status text NOT NULL,
    a_fk integer NOT NULL references a(id)
        ON DELETE CASCADE,
    en_fk integer NOT NULL references en(id)
        ON DELETE CASCADE,
    UNIQUE(a_fk, en_fk),
    CHECK (status IN ('present','absent'))
) STRICT;

CREATE INDEX IF NOT EXISTS idx_a2_en_fk on a2(en_fk);

CREATE TABLE IF NOT EXISTS p(
    id integer PRIMARY KEY ,
    name text NOT NULL,
    start_date text NOT NULL,
    end_date text NOT NULL,
    amount integer NOT NULL,
    c_fk integer NOT NULL references c(id)
        ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_p_c_fk on p(c_fk);

CREATE TABLE IF NOT EXISTS p2(
    id integer PRIMARY KEY ,
    status text NOT NULL,
    p_fk integer NOT NULL references p(id)
        ON DELETE CASCADE,
    en_fk integer NOT NULL references en(id)
        ON DELETE CASCADE,
    UNIQUE(p_fk, en_fk),
    CHECK (status IN ('paid' , 'unpaid'))
) STRICT;

CREATE INDEX IF NOT EXISTS idx_p2_en_fk on p2(en_fk);
`;
export default ddl;
