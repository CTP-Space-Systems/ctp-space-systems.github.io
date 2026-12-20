---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/cat-active/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/cat/active.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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
<H2> Object Catalogs  </H2>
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
GCAT Release 1.8.9  (2026 Nov  6) | Data Update 2026 Dec 19

<H2>Active Catalog Column Descriptions</H2>
<P><BR>
The
<A HREF="../../data/derived/active.html">active catalog</A>
lists payloads which are or may be still transmitting.
<P><BR>
However, I only infrequently update the active/not-active status of satellites and in any case the status is often a guess,
if the satellite does not actively manuever.
<P><BR>
The fields in this file are all simply copied from satcat and psatcat, for full explanation see the documentation
for those files.
<P><BR>
<UL>
<LI class="blix"> <B>(1) JCAT - NORAD number</B>
<LI class="blix"> <B>(2) Piece - COSPAR designation</B>
<LI class="blix"> <B>(3) Name</B>
<LI class="blix"> <B>(4) LDate - Launch date UTC   (from satcat)</B>
<LI class="blix"> <B>(5) LState - State associated with the launch provider/agency (from launch cat)</B>
<LI class="blix"> <B>(6) Owner - Owner/operator organization, see the Orgs catalog (from satcat)</B>
<LI class="blix"> <B>(7) OwnState - State associated from the owner (from satcat)</B>
<LI class="blix"> <B>(8) UNState -  State which registered it with the UN (from psatcat). If in square brackets, it's the</B>
state which *should* have registered it with the UN but has not yet done so.
<LI class="blix"> <B>(9) Manu -  manufacturer (prime contractor) organizaiton</B>
<LI class="blix"> <B>(10) ManuCy - country of manufacturer</B>
<LI class="blix"> <B>(11) Launch Mass (kg) -  total mass, from satcat</B>
<LI class="blix"> <B>(12) Dry Mass (kg) - dry mass, from satcat</B>
<LI class="blix"> <B>(13) Class - see psatcat</B>
<LI class="blix"> <B>(14) Category - see psatcat</B>
<LI class="blix"> <B>(15) TF - flag denoting special status of activity, from psatcat.  Z - zombie sat, broadcasting beacon but not in active use</B> E -
active but beyond Earth orbit.  Other values are not currently meaningful.
<LI class="blix"> <B>(16) Manuever flag - M if the satellite has the capability to make orbital changes</B>
<LI class="blix"> <B>(17) Perigee (km) of a representative early operational orbit, km, from satcat</B>
<LI class="blix"> <B>(18) Apogee (km) of a representative early operational orbit, km, from satcat</B>
<LI class="blix"> <B>(19) Inclination (deg) of a representative early operational orbit, deg, from satcat</B>
<LI class="blix"> <B>(20) Geostationary longitude if relevant, deg E [not yet filled in]</B>
<LI class="blix"> <B>(21) OpOrbit - string representing orbit type, from satcat</B>
</UL>
<P><BR>
<P><BR>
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
