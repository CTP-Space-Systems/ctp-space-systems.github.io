---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-desig/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/desig.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

<html><head>
<meta http-equiv="content-type" content="text/html; charset=UTF-8">
<meta name="description" content="Jonathan McDowell's new homepage">
<meta name="keywords" content="Jonathan, McDowell, space, astronomy, Chandra">
<title>Jonathan's Space Report | GCAT</title>
<link rel="stylesheet" type="text/css" href="https://planet4589.org/space/gcat/css/style.css">
</head>
<body>
<header>
<H1>GCAT: General Catalog of Artificial Space Objects</H1>
<H3>Jonathan C. McDowell</H3>
<H2> Definitions  </H2>
</header>
<section style="font-size: 20px">
<nav style="width:30%;">
<UL id="navul">
<LI><A HREF="../../index.html">Introduction</A>
<LI><A HREF="../intro/index.html">I. Definitions and Conventions</A>
<UL>
<LI><A HREF="../intro/vague.html">Time Representations and Vague Date Format</A>
<LI><A HREF="../intro/space.html">Space and Orbit</A>
<LI><A HREF="../intro/frames.html">Orbital Parameters and Coordinate Frames</A>
<LI><A HREF="../intro/jcat.html">JCAT catalog identifiers</A>
<LI><A HREF="../intro/desig.html">Launch and Piece Designations</A>
<LI><A HREF="../intro/type.html">SatType scheme</A>
<LI><A HREF="../intro/phases.html">Phases and Status values</A>
<LI><A HREF="../intro/success.html">Launch Success Fractions</A>
<LI><A HREF="../intro/orbits.html">Orbit Category values</A>
<LI><A HREF="../intro/u.html">Uncataloged ('U') Launches</A>
<LI><A HREF="../intro/analyst.html">Space Force 'Analyst' Objects</A>
<LI><A HREF="../intro/nom.html">Nomenclature Codes</A>
<LI><A HREF="../intro/service.html">Launch Service Codes</A>
<LI><A HREF="../intro/profile.html">Launch Profile Codes</A>
</UL>
<LI><A HREF="../orgs/index.html">II: Organizations Database</A>
<LI><A HREF="../sites/index.html">III: Launch Origins Database</A>
<LI><A HREF="../platforms/index.html">IV: Launch Platforms</A>
<LI><A HREF="../lvs/index.html">V: Launch Vehicles</A>
<LI><A HREF="../launch/index.html">VI: Launch Lists</A>
<LI><A HREF="../worlds/index.html">VII: Worlds in the Solar System</A>
<LI><A HREF="../cat/index.html">VIII: Object Catalogs</A>
<LI><A HREF="../intro/ack.html">Acknowledgements</A>
</UL>
</nav>
<div class="core">

<H2>Launch Designations and Piece Designations</H2>
Each rocket launch in the database is labelled with a unique designation.
For successful orbital launches, we use the International Designation
(also called the COSPAR designation, after the  Committee on Space Research
which adopted the system.) For other launches, I use a variation on that scheme
of my own design. I introduce the generalized concept of
`launch designation' to include the International/COSPAR designation and other
similar schemes. The term `piece designation' is also introduced to generalize
the per-piece (per-cataloged-object) international designation.
<P><BR>
Note that for catalog pieces in the SATCAT, the launch encoded in the international designation
is not always the actual launch. In particular, all objects deployed from the ISS
are give 1998-067 designations (the Zarya launch) even if they were launched on a much later
cargo ship. However, the correct launch for an object can be found in the object catalogs by tracing back
the Parent fields to the launch vehicle.

<H2>The COSPAR designation</H2>
The COSPAR designation scheme applies to both launches and to cataloged orbiting objects.
It has been in use since January 1963.
<P><BR>
For launches, the scheme is of the form 'year - launch number in year'.
For example,  2005-012 indicates the 12th launch to reach orbit in the year 2005.
<P><BR>
For individual objects, a `piece designation' is used, with a sequence of letters appended
to the launch designation; 2005-012E is the fifth (E) piece
associated with that launch.
The piece letters run from A to Z, then AA to AZ, BA ... to ZZ, AAA to AAZ,
etc., always omitting the letters I and O. Usually, the first piece
letters are reserved for the main payloads, followed by the rocket stages,
followed by debris. However, there are frequent exceptions to this rule.
<P><BR>
You can think of the piece letter scheme as a base 24 number.
The largest number of pieces assigned to a launch as of 2020 is for 1999-025; object 1999-025EYS is the 3449th piece from the launch
(5 x 24 x 24 + 23 x 24 + 17 = 3449 ).
The mapping of piece number to piece letter for the first 72 objects of a launch is given in the figure below for convenience.
<P><BR>
<A HREF="../../images/intro/alpha.jpg"><IMG WIDTH=500 SRC="../../images/intro/alpha.jpg"></A>
<P><BR>
<P><BR>
Usually the launch numbers are in chronological order within the year. There
are, nevertheless, rare exceptions to this rule.
<P><BR>
In principle, international designations are assigned to launches and pieces
of launches which either complete a full orbit of the Earth or reach
the Moon or beyond. Again, there are exceptions - launches which completed
an orbit but did not get a designation, and launches or pieces which
did not complete an orbit but got a designation anyway.
<P><BR>
It is currently conventional to use three digits for the launch number, including
leading zeros;
e.g. 2020-005A. However, this is not part of the definition of the designation;
e.g. 2020-05A is also a valid use and means the same thing.
<P><BR>
As a special case, launch number 000 of the year is used for cataloged objects whose parent
launch is unknown. This special case has been used very rarely and most of
the relevant cases have since been identified with known launches and given revised designations.
I tabulate all such cases here.
<P><BR>
<TABLE BORDER=1>
<TR><TH>US Satcat Number<TH>Original designation<TH>Current designation<TH>Notes</TR>
<TR><TD>S02428<TD>1966-000A<TD>1965-058D</TR>
<TR><TD>S02429<TD>1966-000B<TD>1963-014DG</TR>
<TR><TD>S02430<TD>1966-000C<TD>1963-014DH</TR>
<TR><TD>S02431<TD>1966-000D<TD>1963-014AC</TR>
<TR><TD>S04924<TD>1971-000A<TD>1962 B LAM 2 (1962-059B)</TR>
<TR><TD>S04925<TD>1971-000B<TD>1964-086B</TR>
<TR><TD>S04926<TD>1971-000C<TD>1964-086C</TR>
<TR><TD>S05309<TD>1971-000D<TD>1965-108H</TR>
<TR><TD>S05310<TD>1971-000E<TD><TD>maybe should be 1971-039D?</TR>
<TR><TD>S40328<TD>2014-000A<TD>1982-029P</TR>
</TABLE>

<H2>The Harvard designation</H2>
The first scheme for designating orbital launches was the Harvard scheme,
invented by Fred Whipple and colleagues in 1957 and published in the Harvard
Announcement Circulars from the Harvard Observatory. This was of the
form "year - greek letter - piece number", as in
1957 &alpha; 2,
indicating
the second object of the first (Alpha) launch of 1957.
<P><BR>
This system was used for launches until the end of 1962,
and the last launch to use the scheme was
1962 &beta;&omega;.
which had two pieces,
1962 &beta;&omega; 1 and 1962 &beta;&omega; 2.
However, in
later years when new debris objects were discovered from those launches,
NORAD (acting on behalf of COSPAR) also designated them using the Harvard scheme.
For example, in 1992 a new debris object from the Ablestar 008 breakup was cataloged
as NORAD number 21986 and given international designation
1961 &omicron; 300
(1961 Omicron 300) using the Harvard scheme.
<P><BR>
Designation of new objects had at some point been delegated to NORAD by COSPAR. However,
it's not entirely clear that control of the scheme itself was designated. Thus,
when in the late 1990s NORAD retrospectively reassigned all Harvard designations using
the post-1963 scheme, it's not clear that was really a legitimate thing to do.
From the point of view of historical consistency, I prefer to retain original designations
rather than reassign them. Thus, although the US DoD now refers to object 21986
as 1961-015MM, I still use its original designation.
<P><BR>
In most of my database files I map the Greek letters to an ASCII representation (mostly
because I started this project long before Unicode was a thing). The representation
used is indicated in the following table as `Code'. `Order' is the numerical order of
launch (and the launch number in the new COSPAR scheme). I also provide the full English
names of the Greek sequences, since the Greek alphabet may be less familiar to 21st-century readers.
<P><BR>
<A HREF="../../images/intro/greek.jpg"><IMG WIDTH=1000 SRC="../../images/intro/greek.jpg"></A>
<P><BR>

<H2>JSR scheme</H2>
In the data files associated with my newsletter Jonathan's Space Report (JSR), I
introduced a new designation scheme for launches not covered by the existing international
designations.
<P><BR>
You can call this the "JSR" scheme or even the
"New Harvard" scheme (technically
I work for the Smithsonian Institution's SAO, and I'm doing this on my own time, but
to the extent that I'm on the Harvard campus and support space-related outreach inquiries for the Harvard-Smithsonian
Center for Astrophysics, and recalling that Fred's satellite support team  was an SAO program too, it's good enough.)
<P><BR>
The only other comprehensive scheme for suborbital launch designations that I am aware of
was from the World Data Center for Rockets and Satellites-A (WDC/RS-A) at NASA-Goddard.
They assigned numbers to sounding rockets using a scheme of the form
Ryymm-ddnn - example, R7402-1311 for the 11th
cataloged launch on 1974 Feb 13.
They only covered scientific sounding rockets (not, e.g., missile launches or failed
orbital launches).
I considered retaining these
designations but instead have found it more useful to
use a scheme similar to international designations for orbital launches.
<P><BR>
My scheme is similar to the current international designation except that a `class letter'
is added following the hyphen. The letter used indicates the type of launch, as described
below. For example, the class letter F denotes a failed orbital launch attempt and
the designation 2005-F03 indicates the third failed attempt in the year 2005.
<P><BR>
Since the non-orbital catalog is incomplete, and I often
identify previously undocumented historical launches, there are many more
cases of launch numbers that are not chronological. Thus,
1961-S227 may have a launch date later than 1961-S511. Ordering within a year is therefore
essentially arbitrary (although I start off *trying* to make it chronological).
<P><BR>
Another wrinkle is that launches can change designation. If I've got
documentation on a Nike Apache launch with no information on apogee, I
may assume it worked and give it an S designation. If I later find it
failed at low altitude, I will retire the S designation and assign a new
A designation. I've been rather cavalier about this until now, but hope to be better in
future about recording such changes explicitly.
<P><BR>
Note that the JSR scheme is only for launches - there is no equivalent of the `piece letter',
at least for now. For space catalog objects from such launches,
my practice is to use the launch designation in the `piece designation' field.
Thus, all objects from launch 2005-F03 have JSR designation 2005-F03, rather than
being 2005-F03A, 2005-F03B, etc.
<P><BR>
The categories used are presented in the following table:
<TABLE BORDER=1>
<TR><TH>Class Letter<TH>Launches<TH>Criteria</TR>
<TR><TD>(none)<TD>Orbital launch with COSPAR designation.</TR>
<TR><TD>A<TD>Endoatmospheric flight<TD>apogee less than 50 km.</TR>
<TR><TD>C<TD>Not a launch - Used for groups of objects whose launch is unknown, like some ISS cargo</TR>
<TR><TD>E<TD>Pad explosion<TD>rocket blew up, apogee in controlled flight less than a few cm</TR>
<TR><TD>F<TD>Failed orbital launch attempt</TR>
<TR><TD>M<TD>Mesospheric flight<TD>apogee between 50 and 80 km</TR>
<TR><TD>S<TD>Suborbital space launch<TD>apogee more than 80 km</TR>
<TR><TD>U<TD>Uncataloged orbital-energy launch<TD>See below.</TR>
<TR><TD>W<TD>Mesospheric flight<TD>same as M, obsolete</TR>
<TR><TD>Y<TD>Suborbital space launch<TD>same as S, obsolete</TR>
</TABLE>
<P><BR>
Orbital launch failures (class F) also satisfy the criteria for either A, M or S classes,
but differ in that the intent was to achieve orbit. (F overrides A, M or S; but U overrides F.)
<P><BR>
Some small meteorological rocket launches have W and Y class letters. I have discontinued
assigning new launch designations in these classes, and the existing ones should
be treated as if they were in classes M and S respectively.
<P><BR>
I use 'U' to indicate
a launch that should have received a regular designation but did not
(e.g. 1995-U01). I also use it for a small set of interesting launches which
had total energy (kinetic + potential) equal or greater than that needed for low Earth orbit
with positive perigee.
This includes some low-perigee orbital attempts that reentered within one orbit and
some high speed reentry tests.
<P><BR>
Launches from worlds other than the Earth are given 'U' designations and marked as 'LO' (liftoff)
in the event catalog status. Departures from
rocks (objects that are not large enough to be round due to self-gravity, working definition:
objects with radius less than 200 km) are also marked as 'LO' but are not given launch designations;
they are considered to be a new phase in the existing launch.

<H2>Unknown objects</H2>
Sometimes we have to deal with objects of unknown origin - they cannot be assocated with
a launch. A few have entries in the official US catalog with a year assigned with launch
number zero; designations like 1966-00C, for example. For objects not in the US catalog,
I use the special designation 'UNK'.
</div>
</section>
<footer>
<br/>
<br/>
</footer>

---

[Report index](/space-objects-data-repository/report/) · [Database & Search](/space-objects-data-repository/database/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
