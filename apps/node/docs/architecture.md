# Architecture

This file goes over how the whole node server works. The way of thought and maybe some conventions(maybe)

## Index

1. [Layers](#layers)
2. [Authentication System](#authentication-system)
3. [Database](database.md)

## Layers

Request ----> Verify ----> Auth ----> Execute\
Note: Verify is a router named `verify`. Auth-Execute are single router of any name like `std`, `admin` etc. The first handlers most likely is/will be Auth layer

### Verify

Its looks at your jwt token (if u have one) and **verifies** it. so the identification is no longer a **claim** but a **fact** trusted by next layer. Passes a `res.locals` as `who` object for Auth to read. on fail returns **401 Unathourized**

### Auth

Reads and trusts `res.locals` and allows a request or forbids it. Passes to next layer as a fact that, this dude is allowed to execute this. On fail returns **403 Forbidden**

### Execute

if it gets to this layer, it blindly executes this. On failing to execute for some reason returns **500 Server error**

### example

assume 3 persons X,Y,Z. and rule is everyone gets to see own data

1. X requests with token of claiming to be X, and wanting to see X's data
2. Y requests with token of claiming to be Y, and wanting to see X's data
3. Z requests with token of claiming to be X, and wanting to see X's data

Server responds:

1. Verified token, Allowed permission = Data sent
2. Verified token, Rejected permission = NO data sent
3. Rejected token = NO data sent\
   Note: Z is trying to impersonate X, he needs to know X's password

## Authentication System

we are using two tokens. and are created/issued by jwtissue router, we will call them `bigjwt` and `smalljwt`

### bigjwt

Http-only cookie. Long time (30d) only sent to /api/jwtissue/bearer. Created/issued at /api/jwtissue/cookie. After matching ID and password jwt is returned. It keeps user logged in for said long time.

### smalljwt

authorization bearer token. Short time (~20min) sent to every request, auth is based on this token. created/issued at /api/jwtissue/bearer. Needs the bigjwt present to get smalljwt. mainly being short time, even if stolen via XSS, its shortlived
