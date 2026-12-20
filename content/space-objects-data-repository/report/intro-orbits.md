---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-orbits/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/orbits.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>Orbital Categories</H2>
The following table gives the abbreviations I use to summarize different orbital categories (notably,
in the OpOrbit field of the object catalogs.)
LEO is (the upper part of) Low Earth Orbit; LLEO is Lower LEO, below 600 km. GEO is Geosynchronous Earth Orbit.
<P><BR>
`Height' h is defined as geocentric semi-major axis minus Earth equatorial radius:  (a-6378.0 km); i.e.
average of conventional perigee (hp) and apogee (ha) heights. Heights are in km, inclination in degrees.
<P><BR>
One common conventional upper boundary of LEO is a 2 hour period (and it's enshrined
in code as part of the SGP4 model.) Orbital period makes the most
sense for defining boundaries between there and GEO, while height makes the most sense
for the lower boundaries. This makes the definition scheme a bit patchwork - sorry.
<P><BR>
Prior to release 1.3 (Sep 2022) I used a 2-hour period (1681 km altitude) as the
upper boundary of LEO. I now use 2000 km altitude, which has become the more common usage
in recent years.
<P><BR>
<TABLE BORDER=1>
<TR><TH>Code<TH>Name<TH>Period (hr:min)<TH>Height (km)<TH>Inclination (deg)<TH>Eccentricity</TR>
<TR><TD>ATM   <TD>Atmospheric<TD><TD>ha below 80<TD></TR>
<TR><TD>SO    <TD>Suborbital <TD><TD>hp below 0, ha above 80<TD></TR>
<TR><TD>TA    <TD>Trans-Atm. <TD><TD>hp from 0 to 80, ha above 80<TD></TR>
<TR><TD>LLEO/E <TD>Lower LEO/Equatorial<TD><TD>h  80 to 600<TD>0 to 25 </TR>
<TR><TD>LLEO/I <TD>Lower LEO/Intermediate<TD><TD>h 80 to 600<TD>25 to 85</TR>
<TR><TD>LLEO/P <TD>Lower LEO/Polar<TD><TD>h 80 to 600<TD>85 to 95 </TR>
<TR><TD>LLEO/S <TD>Lower LEO/Sun-Sync <TD><TD>h 80 to 600<TD>95 to 104</TR>
<TR><TD>LLEO/R <TD>Lower LEO/Retrograde<TD><TD>h 80 to 600<TD>104 to 180</TR>
<TR><TD>LEO/E <TD>Upper LEO/Equatorial<TD><TD>h 600 to 2000<TD>0 to 25 </TR>
<TR><TD>LEO/I <TD>Upper LEO/Intermediate<TD><TD>h 600 to 2000<TD>25 to 85</TR>
<TR><TD>LEO/P <TD>Upper LEO/Polar<TD>Up to 2:07<TD>h 600 to 2000<TD>85 to 95 </TR>
<TR><TD>LEO/S <TD>Upper LEO/Sun-Sync <TD>Up to 2:07<TD>h 600 to 2000<TD>95 to 104</TR>
<TR><TD>LEO/R <TD>Upper LEO/Retrograde<TD>Up to 2:07<TD>h 600 to 2000<TD>104 to 180</TR>
<TR><TD>MEO   <TD>Medium Earth Orbit   <TD>2:07 - 23:00 <TD><TD><TD>0.00-0.50</TR>
<TR><TD>HEO   <TD>Highly Elliptical orbit<TD>4:03 - 23:00 <TD><TD><TD>0.50-0.92</TR>
<TR><TD>HEO/M <TD>Molniya   <TD>11:30 - 12:30 <TD><TD>62.0 - 64.0 <TD>0.50 - 0.77 </TR>
<TR><TD>GTO   <TD>Geotransfer<TD>10:00 - 12:30 <TD><TD>0.0 - 85.0 <TD>0.50 - 0.77 </TR>
<TR><TD>GEO/S <TD>Stationary <TD>23:55.5-23:56.5<TD><TD>0.0  -  3.0 <TD>0.00 - 0.01</TR>
<TR><TD>GEO/I <TD>Inclined GEO<TD>23:55.5-23:56.5<TD><TD>3.0 - 25.0  <TD>0.00 - 0.05</TR>
<TR><TD>GEO/T <TD>Synchronous <TD>23:55.5-23:56.5<TD><TD>0.0 - 180.0 <TD>0.00 - 0.85</TR>
<TR><TD>GEO/D <TD>Drift GEO   <TD>23:00 - 25:00 <TD><TD>0.0 - 3.0   <TD>0.00 - 0.05</TR>
<TR><TD>GEO/SI<TD>Inclined GEO<TD>23:55.5-23:56.5<TD><TD>3.0 - 25.0  <TD>0.00 - 0.05</TR>
<TR><TD>GEO/ID<TD>Inclined Drift<TD>23:41 - 24:11 <TD><TD>3.0 - 25.0  <TD>0.00 - 0.05</TR>
<TR><TD>GEO/NS<TD>Near-sync  <TD>23:00 - 25:00 <TD><TD>0.0 - 180.0 <TD>0.0 -  0.85 </TR>
<TR><TD>VHEO   <TD>Very High Earth Orbit<TD>Above 25:00 <TD><TD>0.0 - 180.0<TD>0.0 - 1.00</TR>
<TR><TD>DSO   <TD>Deep Space Orbit    <TD><TD>h above 145688 to 318200     <TD><TD>0.0 to 1.0</TR>
<TR><TD>CLO   <TD>Cislunar/Translunar <TD><TD>h from 318200 to 1.5 million <TD><TD>0.0 to 1.0</TR>
<TR><TD>EEO   <TD>Earth Escape  <TD><TD>h less than 1.5 million <TD><TD>Above 1.0</TR>
<TR><TD>HCO   <TD>Heliocentric     <TD><TD>h more than 1.5 million<TD><TD>Heliocentric e 0.0 to 1.0</TR>
<TR><TD>PCO   <TD>Planetocentric   <TD><TD>Central body not Earth or Sun<TD></TR>
<TR><TD>SSE   <TD>Solar System Escape <TD><TD><TD><TD>Heliocentric e above 1.0</TR>
</TABLE>
</div>
</section>
<footer>
<br/>
<br/>
</footer>

---

[Report index](/space-objects-data-repository/report/) · [Database & Search](/space-objects-data-repository/database/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
