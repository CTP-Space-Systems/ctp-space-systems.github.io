---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-success/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/success.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>Launch Success Fractions</H2>
The practice, of which I and others have long been guilty, of evaluating launch
vehicle reliability based on a simple pass/fail value for each launch is rather a
blunt instrument. To try and do a bit better, I have added a
<B>launch success fraction</B>
in some cases.
<P><BR>
In the LaunchCode field of the launch lists, I take a rather old-fashioned view of
success and failure. Nowadays, if a commercial satellite launch vehicle fails to
deliver all its customer payloads to the correct orbit in working order,
the launch is considered a total failure. In the 1950s, however,
a US government launch that got only a few metres off the pad might still be considered a `partial success',
for example because it demonstrated the correct functioning of the engine ignition
system and the ability of the rocket to fly in vaguely the right direction.
<P><BR>
When you're assessing the capability of launch vehicles over decades and comparing
those from new space players and established spacefarers, this older approach is
actually helpful. In 2012 I introduced the following scheme.
<P><BR>
For pass/fail purposes I consider a score of less than 0.75  to be a failure; one could argue for
lowering that boundary a little bit.
<P><BR>
For launches with a single payload, or multiple equal-priority payloads, I give:
<TABLE BORDER=1>
<TR><TD>- full success<TD>1.00</TR>
<TR><TD>- orbit usable but not nominal<TD>0.75</TR>
<TR><TD>- orbit but not a usable one<TD>0.40</TR>
<TR><TD>- payload failed to separate or fatally damaged by LV<TD>0.25<TD>(even if good orbit)</TR>
<TR><TD>- orbit not reached<TD>0.00<TD>(or reentry after circa 1 orbit)</TR>
</TABLE>
<P><BR>
For missions with primary (P) and secondary (S) payloads, a rough scaling
to give the P 3 times the weight of S -
<TABLE BORDER=1>
<TR><TD>- full success<TD>1.00</TR>
<TR><TD>- S off-nominal orbit<TD>0.95</TR>
<TR><TD>- S unusable orbit<TD>0.85</TR>
<TR><TD>- S failed to sep<TD>0.75</TR>
<TR><TD>- P off-nominal orbit<TD>0.55</TR>
<TR><TD>- P unusable orbit<TD>0.30</TR>
<TR><TD>- P failed to separate<TD>0.10</TR>
</TABLE>
<P><BR>
There's still some subjectivity here, and I've allowed myself to assign intermediate values,
e.g. when an orbit is only slightly off-nominal. Now obviously scores of 0.40 or less
are going to mean an unhappy customer, but I think it's still worth distinguishing from complete
failure to orbit a it usually indicates a vehicle which is 'close' to working in contrast
to some vehicles which never make it beyond first or second stage burn.
In my initial implementation in 2012, the scores assigned that differ from 0.0 and 1.0 were:
<TABLE BORDER=1>
<TR><TH>Score<TH WIDTH=600>LaunchCode<TH>Launch (Launch desig, vehicle)</TR>
<TR><TD>0.25<TD WIDTH=600>OF25<TD>96-061 Pegasus</TR>
<TR><TD>0.40<TD WIDTH=600>OF40<TD>63-021 Thor Agena, 67-032 Proton. 76-062,76-088, 80-031, 86-075,90-055 Molniya, 78-119, 95-052 Kosmos,   84-120, 04-052 Tsiklon, 91-051 Pegasus, 95-U01 Mu-3S-II, 96-048 CZ-3, 80-043 Atlas,   99-017, 99-023 Titan, 99-024 Delta 3, 06-006, 08-011, 11-045, 12-044 Proton/Briz, 11-005 Rokot</TR>
<TR><TD>0.45<TD WIDTH=600>OF45<TD>04-050 Delta 4H  (primary payload medium-bad orbit, secondary failed to orbit)</TR>
<TR><TD>0.50<TD WIDTH=600>OF50<TD>01-029 Ariane 5/V142</TR>
<TR><TD>0.75<TD WIDTH=600>OS75<TD>97-057 PSLV, 97-066 Ariane 502, 07-027 Atlas V/NROL-30, 09-029 Soyuz/Meridian</TR>
<TR><TD>0.80<TD WIDTH=600>OS80<TD>00-048 Delta 3, 01-015 GSLV  (somewhat off-nominal orbit)</TR>
<TR><TD>0.85<TD WIDTH=600>OS85<TD>12-054 Falcon 9  (primary perfect, secondary unusable)</TR>
</TABLE>

<H2>Failure codes</H2>
The launch list files now include a column for a failure code. The values have not yet all
been filled in; this will be a 'work in progress' for a while.
The codes are designed to describe orbital launch failures, but are also occasionally
applied to suborbital flights.
<P><BR>
In some orbital launches, the launch vehicle targets a suborbital trajectory
and the payload has its own engine to perform orbit insertion. This can lead
to a situation where the LV is fully successful but the payload does not reach orbit
due to a malfunction of its own (cases PG, PI, PP).
<P><BR>
An asterisk at the end of the code (e.g. S2P*) indiicates that despite the failure, subsequent
stages continued to operate and fired correctly except for being on the wrong trajectory.
<P><BR>
<TABLE BORDER=1>
<TR><TD>- AD<TD>Accidental destruct (erroneous range safety or onboard destruct or termination)</TR>
<TR><TD>- AL<TD>Accidental launch or ignition (Discoverer 0, Tianlong-3 S1).</TR>
<TR><TD>- FF<TD>Fairing related failure (no fairing sep, or MaxQ failure, fairing destroyed)</TR>
<TR><TD>- FS<TD>Structure failure other than fairing and other than due to previous loss of control</TR>
<TR><TD>- PA<TD>Payload failed to separate from payload adapter</TR>
<TR><TD>- PE<TD>Exploded on pad prior to lifting off</TR>
<TR><TD>- PG<TD>Payload orbit insertion system, attitude or guidance problem</TR>
<TR><TD>- PI<TD>Payload orbit insertion system, ignition problem.</TR>
<TR><TD>- PP<TD>Payload orbit insertion system, propulsion problem</TR>
<TR><TD>- Sn<TD>Failure in stage n, e.g S2 is failure in stage 2</TR>
<TR><TD>- SnB<TD>Boom - Exploded or RUD during stage n</TR>
<TR><TD>- SnE<TD>Electrical or power systems failure during stage n.</TR>
<TR><TD>- SnG<TD>Guidance or attitude control  failure during stage n, including software error</TR>
<TR><TD>- SnGm<TD>Guidance, attitude control failure during burn m of stage n, including software error</TR>
<TR><TD>- SnI<TD>Failure in stage n, engine did not ignite or did not reach full thrust</TR>
<TR><TD>- SnP<TD>Propulsion failure in stage n, early shutdown including lack of propellant</TR>
<TR><TD>- SnPm<TD>Propulsion failure in burn m (m=2 or more) of stage n, early shutdown including lack of propellant</TR>
<TR><TD>- SnR<TD>Failure of stage n to restart for burn 2 or later</TR>
<TR><TD>- SnS<TD>Separation failure or bad separation between stage n and stage n+1</TR>
<TR><TD>- SnU<TD>Underperformance during stage n</TR>
<TR><TD>- U<TD>Failure, all details unknown</TR>
<TR><TD>- UX<TD>Unconfirmed failure (may not have launched, or reaching orbit may not have been intended).</TR>
<TR><TD>- WX<TD>Weather (lightning strike or other)</TR>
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
