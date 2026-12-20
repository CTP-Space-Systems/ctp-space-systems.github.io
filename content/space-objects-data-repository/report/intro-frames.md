---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-frames/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/frames.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>Orbital Parameters and Coordinate Frames</H2>

<H2>Perigee and Apogee</H2>
The perigee and apogee are respectively the closest and furthers points of the orbit from the
Earth's surface. This apparently simple definition has some complications.
<P><BR>
In the strictest meaning of the words, the perigee and apogee are
<B>points </B>
in an elliptical
orbit at which the orbiting object has the smallest and largest radius vectors respectively.
They lie at opposite ends of the semi-major axis of the ellipse.
<P><BR>
We often refer to the perigee and apogee
<B>heights; </B>
i.e. the height of the perigee and apogee
points above the planetary surface. Loosely, we drop the word `height' and refer to
these values simply as the perigee and apogee.
<P><BR>
But complications arise when you start thinking about the fact that the Earth is not actually
a sphere, but (to a much better approximation) an oblate spheroid - its cross-section is also
an ellipse. Depending on the orientation of the orbit, the two ellipses are misaligned.
In the figure below,  a satellite orbit in red is drawn around an exaggerated Earth in blue.
In this case,
the smallest height of the orbit around the spheroid Earth
is not necessarily the height of the perigee point P. In fact
in the example shown, the point of smallest height is about 40 degrees further around
the orbit.
<P><BR>
Worse yet, the flattening of the Earth means that the orbit is not actually an
ellipse. The instantaneous (`osculating') orbital parameters
<B>change with time</B>
as you go round the orbit, so the true perigee and apogee are different from ones
obtained from time-averaged `mean elements'.
<P><BR>
<B>It is conventional in space situational awareness contexts to quote perigee and apogee heights</B>
<B>relative to a fictitious perfectly spherical Earth with radius equal to the equatorial radius.</B>
There are a lot of reasons that this makes good sense, but the reader should remember
that the actual height above the Earth may be considerably higher if the perigee is over the
polar regions.
<P><BR>
<A HREF="../../images/intro/e1.jpg"><IMG WIDTH=600 SRC="../../images/intro/e1.jpg"></A>

<H2>The Friends of Perigee and Apogee </H2>
The `gee' in apogee and perigee is from the Greek word for the Earth.
For orbits around other bodies, special names are in use. Most of these are
falling out of favour and are being replaced by the terms periapsis and apoapsis,
referring to the `apsis' (plural, apsides), the generic name for the extreme
points in the orbit. There are several terms used for selenocentric orbits.
I list terms that I've seen in relatively recent use; there are many others.
I'm torn between the poetry of them and the fact that they are totally unnecessary.
<TABLE BORDER=1>
<TR><TH>Central body<TH>Terms<TH>Plural</TR>
<TR><TD COLSPAN=3><B>Still in use</B></TR>
<TR><TD>Earth<TD>perigee, apogee<TD>-gees</TR>
<TR><TD>Sun<TD>perihelion, aphelion<TD>-helia</TR>
<TR><TD>Moon<TD>perilune, apolune<TD>-lunes</TR>
<TR><TD>Moon<TD>periselene, aposelene<TD>-selenes?</TR>
<TR><TD>Mars<TD>periares, apoares<TD>-ares</TR>
<TR><TD>Jupiter<TD>perijove, apojove<TD>-joves</TR>
<TR><TD>Star<TD>periastron, apoastron<TD>-astrons</TR>
<TR><TD>Galaxy<TD>perigalacticon, apogalacticon<TD>-icones? (not used)</TR>
<TR><TD COLSPAN=3><B>Probably obsolescent</B></TR>
<TR><TD>Moon<TD>pericynthion, apocynthion<TD>-cynthia</TR>
<TR><TD>Venus<TD>pericytherion, apocytherion</TR>
<TR><TD>Saturn<TD>perikrone, apokrone</TR>
<TR><TD>Black hole<TD>peribothron, apobothron<TD>-bothroi</TR>
</TABLE>

<H2>Coordinate Frames and Units</H2>
The orbital inclination (and the node and argument of perigee, which
are not given in this release of GCAT) depends on the equator and pole
of your coordinate frame.
<P><BR>
In GCAT, angles are always expressed in degrees and distances are usually in km (but
see below for heliocentric orbits).
<UL>
<LI> Earth orbits are given with respect to the equator of date (strictly, TEME equator).
Note that astronomical positions are often given with respect to the (inertially fixed)
ICRF frame. The Earth wobbles due to precession, so the equator of date changes with
time relative to the ICRF. Distances are always given in km.
<LI> Heliocentric orbits are given with respect to the J2000 ecliptic. Distances
(aphelion and perihelion) are given in astronomical units (AU).
1 AU = 149597870.700 km.
<LI> Orbits around other central bodies (Moon, Mars, etc.)
are given with respect to the IAU equator of that body. Where no IAU equator
is yet defined in JPL Horizons, the ecliptic is used instead. Distances are given in km.
</UL>
</div>
</section>
<footer>
<br/>
<br/>
</footer>

---

[Report index](/space-objects-data-repository/report/) · [Database & Search](/space-objects-data-repository/database/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
