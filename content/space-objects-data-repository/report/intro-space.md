---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-space/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/space.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>Space and Orbit</H2>

<H2>Where Does Space Begin? 80 km!</H2>
In GCAT, I have lists of objects in space as well as some list of objects
in the atmosphere. Where does space begin, though? How do we define it?
I have written extensively about this question, and the answer (at
least for GCAT) is that space begins at 80 km above the geoid.
See my paper on the subject:
<A HREF="https://planet4589.org/space/edge/index.html">McDowell (2018), Acta Astronautica 151, 668</A>
<P><BR>
The paper also discusses the EL1:4 boundary that I use to mark the start of deep space, which lies at 152066 km
from the Earth's center.

<H2>Orbit</H2>
Being in space is not at all the same thing as being in orbit. At least, in the sense of a closed (elliptical or
circular) orbit that does not intersect the Earth.
<P><BR>
To be strict, though, there are several senses of the word
<B>orbit.</B>
In its broadest sense, an orbit is any trajectory of an object in the local gravitational field.
If you stand on the Earth and throw a ball in the air (or make an apple fall from a tree) its path
(neglecting aerodynamic effects) is not, as you were taught in school, a parabola. It is in fact
a very eccentric ellipse with the perigee extremely close to the center of the Earth. The ball
will complete a very small part of this orbit before the surface of the Earth gets in its way.
In this sense, `suborbital' rockets are in fact just orbital rockets with negative perigee height.
<P><BR>
Because even many people in the space field don't appreciate this, it's worth doing the worked example.
Suppose we throw a ball at a 45 degree angle and a moderate speed of 50 km/hr (13.9 m/s); let
us assume we are in Harvard Square (42.4 deg N) and throw the ball due eastwards.
The resulting orbit is -6371.8 x -10.0 km x 42.4 deg, an eccentricty of 0.998.
(As noted in the section on apogees and perigees, we quote the heights relative to
a fictitious 6378 km spherical Earth, and due to oblateness Harvard Square is 10 km below
the zero surface.)
<P><BR>
At the other extreme, an orbit around the Earth can also be hyperbolic, with
eccentricity greater than 1. When
a rocket reaches escape velocity, many writers say `it is now in solar orbit'. From
the point of view of calculating its trajectory in an N-body solar system simulator
that's not the right way to think about it. The object is travelling away from Earth
very fast, but it's still deep in the terrestrial gravity well, far below the geostationary satellites,
and the differential effects of the Sun's gravity are negligible. Only several days later
does the object reach the edge of the Sun-Earth Hill sphere where it is a better approximation
to model it as orbiting the Sun. Until then, I consider it to be in Earth orbit, albeit an
unbound one on an escape trajectory.
<P><BR>
Different categories of orbit (LEO, GEO etc) are noted in the catalogs and defined
in
<A HREF="../intro/orbits.html">the Orbital Categories </A>
section.
</div>
</section>
<footer>
<br/>
<br/>
</footer>

---

[Report index](/space-objects-data-repository/report/) · [Database & Search](/space-objects-data-repository/database/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
