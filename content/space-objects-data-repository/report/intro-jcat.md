---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-jcat/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/jcat.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>JCAT Identifiers</H2>
The General Catalog (GCAT) uses an alphanumeric identifier (JCAT, originally
Jonathan's Catalog ID) to uniquely tag space objects. The identifier
consists of a single prefix letter followed by a sequence number
with either 5 or 9 digits (examples:
A00022; S101234009). The 9 digit case is not yet in use, but is supported in
anticipation of the introduction of 9-digit SATCAT numbers by the US DoD.
<P><BR>
The leading letter tells you which object catalog the object belongs to, as follows:
<TABLE BORDER=1>
<TR><TH>JCAT letter<TH>Catalog</TR>
<TR><TD>A<TD>auxcat (Auxiliary catalog)</TR>
<TR><TD>C<TD>csocat (Complementary catalog)</TR>
<TR><TD>D<TD>deepcat (Deep space catalog)</TR>
<TR><TD>F<TD>ftocat (Failed to orbit catalog)</TR>
<TR><TD>L<TD>lcat (low altitude catalog)</TR>
<TR><TD>R<TD>rcat (suborbital catalog)</TR>
<TR><TD>S<TD>stdcat (Standard catalog)</TR>
<TR><TD>T<TD>tmpcat (Temporary catalog)</TR>
</TABLE>
<P><BR>
Note that there are no prefix letters associated with the ecat (event catalog),
or the heliocentric and lunar-planetary registers, since they contain only objects
already defined in the other catalogs.
<P><BR>
Also, each object with a D (deep space catalog) designation also has an S or A catalog designation which applies
when the object is within near-Earth space.
<P><BR>
Sequence numbers in the A, D, F, L, R, and S catalogs are assigned sequentially
starting with 00001. However, occasional numbers may be missing due to deletions
of spurious or reassigned entries.
<P><BR>
Sequence numbers in the C and T catalogs are not assigned sequentially.
<P><BR>
Sequence numbers in the S catalog are in one-to-one correspondence with the
US SATCAT catalog numbers. Thus, S46112 corresponds to SATCAT satellite 46112 (2020-056A).
<P><BR>
In exceptional cases, future releases of GCAT may reassign existing catalog numbers.
Any such reassignments will be recorded explicitly in an accompanying table.
However, users who have found earlier (pre-GCAT) JCAT catalog numbers that crept into
my public files have no such guarantee - in partcular, auxcat numbers previously
seen in public files may now refer to different objects.

<H2>Extended JCAT identifier</H2>
The Parent field of the object catalogs supports what I call an `extended JCAT ID'.
This consists of a JCAT ID and a
<B>port location </B>
separated by one or more spaces. The port location defines a specific part of the parent object
where the object is attached. It's usually only space station modules or spaceships
that have port locations.
Examples of port locations are:
<UL>
<LI> Docking ports, e.g. A07305 N, Harmony nadir CBM
<LI> JEM Exposed Facility EFU locations, e.g. A07559 EFU5
<LI> ISS truss battery ORU locations, e.g. A07476 1B3
</UL>
For the time being, there's no formal definition table of these port locations.
<P><BR>
In some cases in the object catalog Parent field
an asterisk is appended to the identifier. This is a flag that
the launch designation in the Piece field is not what you'd expect from the launch designation
of the parent. In the normal situation, for example, S45920 has Piece designation 2020-048A,
and its parent S45921 has 2020-048B - both are 2020-048 launch pieces.
But S45916 has Piece designation 1998-067RP, and its parent is
A09547* with piece designation 2020-011, an apparent contradiction.
In fact 2020-011 is the correct launch for both, with launch date 2020 Feb 15, but USSF
assigns 1998-067 piece designations and a 1998 launch date for all objects released form the
ISS. I added the asterisks to facilitate automatic checking: it lets you know to be careful
about the launch date and launch information for this object.
</div>
</section>
<footer>
<br/>
<br/>
</footer>

---

[Report index](/space-objects-data-repository/report/) · [Database & Search](/space-objects-data-repository/database/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
