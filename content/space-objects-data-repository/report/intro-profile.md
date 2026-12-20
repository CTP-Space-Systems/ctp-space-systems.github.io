---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-profile/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/profile.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>Launch Profile Codes</H2>
The launch profile codes are provided in the Category field of the launch lists,
for orbital launches only.
<P><BR>
This field encodes the target orbit type (LEO, GEO etc.), the upper
stage(s) disposal mode, and the number of launch vehicle related debris
objects generated during the launch phase (later stage breakups are not
included). Note that the data in this field represent the intended
result of the launch, not the actual result. It can be used to track the
evolution of space debris mitigation practices used by launch agencies.
<P><BR>
The format of the launch profile code is:
<PRE style="display:inline-block">
Sat XXX CC N
</PRE>
<P><BR>
where XXX is the orbit code for the target orbit, CC encodes the planned
upper stage(s) disposal mode, and N is the number of other debris
objects  planned to be left in orbit from the launch vehicle (not
counting objects released by the payload, although there is some
ambiguity in that).
<P><BR>
The target orbit codes are:
<P><BR>
<TABLE BORDER=1>
<TR><TH>Orbit code<TH>Meaning</TR>
<TR><TD>DSO<TD>Deep space orbit (Earth orbit with apogee beyond 150,000 km)</TR>
<TR><TD>EEO<TD>Earth escape orbit</TR>
<TR><TD>GEO<TD>Direct geosync insertion  </TR>
<TR><TD>GTO<TD>Geosync transfer orbit</TR>
<TR><TD>HEO<TD>Highly elliptical orbit  (except MTO, MOL, DSO)</TR>
<TR><TD>ISS<TD>International Space Station</TR>
<TR><TD>LEO<TD>Low Earth Orbit (other than SSO, LSS, ISS)</TR>
<TR><TD>LSS<TD>LEO space station other than ISS</TR>
<TR><TD>MEO<TD>Medium Earth Orbit</TR>
<TR><TD>MOL<TD>Molniya orbit</TR>
<TR><TD>MTO<TD>MEO transfer orbit (with payload performing MEO circularization)</TR>
<TR><TD>SSO<TD>Sun-sync orbit</TR>
<TR><TD>STO<TD>Supersync transfer orbit (apogee more than 45000 km)</TR>
<TR><TD>XO<TD>Extraterrestrial launch (e.g. launch from lunar surface)</TR>
</TABLE>
<P><BR>
The next part of the launch profile code indicates what measures are taken to dispose of each
upper stage which reaches orbit, or is close to reaching orbit. This section has one,two or
three letters, depending on the number of upper stages reaching orbit.
<P><BR>
Disposal codes are not included for extraterrestrial launches.
<P><BR>
For example, OL means that one upper stage was left in orbit with no orbit change, and a second
one was left in orbit with a perigee lowering burn carried out after payload deployment.
<P><BR>
<TABLE BORDER=1>
<TR><TH>Disposal code<TH>Meaning</TR>
<TR><TD>A<TD>Stage left in Earth orbit, but remains attached to payload by design.</TR>
<TR><TD>B<TD>Stage made depletion burn which boosted it to higher Earth orbit.</TR>
<TR><TD>D<TD>Actively deorbited to destructive reentry</TR>
<TR><TD>E<TD>Stage placed in Earth escape orbit</TR>
<TR><TD>L<TD>Small perigee lowering burn to reduce orbit lifetime (but not meeting criterion for P)</TR>
<TR><TD>O<TD>Left in Earth orbit for later uncontrolled reentry</TR>
<TR><TD>P<TD>Perigee lowered to 180 km or less for rapid decay, or stage left in orbit with that low a perigee to start with.</TR>
<TR><TD>R<TD>Recovered intact for possible reuse (so far, space shuttles only, considered as upper stages).</TR>
<TR><TD>S<TD>Stage left in marginally suborbital trajectory for targeted reentry on first orbit. Stages with perigees above -1000 km are included.</TR>
</TABLE>
<P><BR>
The S cases are typically ones involving disposing of a large core stage by leaving it slightly suborbital and
making the payload or a small insertion stage complete the orbit insertion (for this purpose, the Shuttle
External Tank is counted as a stage). This is a standard way of avoiding leaving a big stage with a non-restartable
engine in low orbit, and is included to highlight this responsible strategy (and as a contrast to cases such as the CZ-5B).
<P><BR>
Finally the number of other launch vehicle-related intentional debris objects is listed. Accidental debris, such
as from upper stage breakups, is not included here. Typically the objects noted are tumble weights, multi-payload
adapters such as Ariane Sylda5, or payload release hardware such as Starlink tension rods.
<P><BR>
For example, 'Sat GTO SO 1' indicates that the launch was targeted for geotransfer orbit, that one stage was marginally
suborbital and another was left in orbit for uncontrolled decay, and one additional debris object was left in orbit.
</div>
</section>
<footer>
<br/>
<br/>
</footer>

---

[Report index](/space-objects-data-repository/report/) · [Database & Search](/space-objects-data-repository/database/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
