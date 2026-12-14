# Database concept and glossary

## Tables

Note: '2' means junction-with-courses in many-many relationship\
Boom: maybe u can visualize instead of read ![_ur blind ig_](blind.svg)
Boom2: svg not drawn yet LOL

1. [Institutes(**i**)](#i)
2. [Students(**s**)](#s)
3. [Courses(**c**)](#c)
4. [Enrollments(**en**)](#en)
5. [Exams(**x**)](#x)
6. [Attendences(**a**)](#a)
7. [Payments(**p**)](#p)
8. [Exams-Junction-with-Courses(**x2**)](#x2)
9. [Attendences-Junction-with-Courses(**a2**)](#a2)
10. [Payments-Junction-with-Courses(**p2**)](#p2)

## Concept

### granted

1. on FK relations are ON DELETE cascade, ie. parent dead = child dead too, ie no EUSC inst, no EUSC-class-XI course
2. root entity are fk less, therefore can't accidently be deleted
3. currently , student account means row in s, and inst account means row in i. So both have password fields
4. phash = hashed password.

### i

root entity, an account AND single one (for now) of an institute. Can have offer many courses, Like Udvash, ACS

### s

root entity, an account of an student. Can be enrolled in different Courses of same/differnt Inst. Like- Rajin\
**CAREFUL** : two course of same inst and two course of diff inst BOTH are legal. Like Udvash-XI and ACS-XI both fine ALSO Udvash-XI and Udvash-XII both fine

### c

child of institute. like Udvash-XI, Udvash-XII etc

### x

child of course. Like Udvash-XI-Physics1st-Daily

### en

child of course & student, Like Rajin-enrolling in Udvash-XI

### a

child of course. Like UDavash-XI-15June2026 (attendence for class)

### p

child of course. Like Udvash-XI-OctMonthly (can be at any time, ie onetime, monthly or anyhting)

### x2

child of exam & enroll. Like Rajin - Udvash-XI-Physics1st-daily = 100/100

### a2

child of attendece & enroll. Like Rajin - Udavash-XI-15June2026 = Absent

### p2

child of payment & enroll. Like Rajin - Udavash-XI-OctMonthly = Paid
