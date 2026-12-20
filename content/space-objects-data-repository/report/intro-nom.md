---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-nom/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/nom.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>Nomenclature codes (work in progress)</H2>
Satellites use a variety of nomenclature schemes and many satellites have multiple names.
The GCAT object catalogs provide a primary post-launch name (`Name'), a (often pre-launch) payload
name (`PLName') and optionally a comma-delimited list of further alternate names.
<P><BR>
For some purposes it is useful to flag which nomenclature scheme is being used for which name.
In order to do this, GCAT introduces a 'nomenclature code' used to tag specific names.
This code is usually a one or two letter string, but I reserve the right to make the strings
longer in future.
<P><BR>
The NomCodes can in principle support use cases such as:
<UL>
<LI> Print only the manufacturer name
<LI> List all satellites with an early NASA 'S-45A' style designation
<LI> Omit NRO mission names
</UL>
However, that would require the NomCodes to be entered for all satellites. The user is warned
that as of mid 2021, only a handful of satellites have NomCodes assigned. The intent is that
NomCodes will be added as time goes on, but completion of that project is likely to take years.

<H2>NomCodes file</H2>
<P><BR>
Valid nomenclature codes are listed in the
<A HREF="../cat/nom.txt">NomCodes </A>
file.

<H2>NomCodes in object catalog AltNames field</H2>
<P><BR>
Nom codes are included as colon-delimited suffixes in the AltNames field.
For example, the AltNames field might be
<PRE style="display:inline-block">
Zenit-6 No. 7L:RC,11F645 No. 76038-407:RB
</PRE>
This says the object has two alternate names:
<PRE style="display:inline-block">
1: Zenit-6 No. 7L
2: 11F645 No. 76038-407
</PRE>
The first one has nomenclature code RC, and the second one has nomenclature code RB.
The RC code tells us that that name is a Soviet/Russian manufacturer name.
<P><BR>
These NomCode suffixes are not currently supported in the Name and PLName fields, Instead,
NomCode values for those fields may be listed at the beginning of the AltNames field,
as for example:
<PRE style="display:inline-block">
:C,:RD,Zenit-6 No. 7L,11F645 No. 76038-407:RB
</PRE>
<P><BR>
Parsing this string, we see that the first comma-delimited item is a NomCode (because it
has a colon, which is treated as a special character) without a name prefixed to it.
So, it is interpreted as a NomCode for the Name field. The second comma delimited
item is also a NomCode with no name prefixed, so it is a NomCode for the PLName field.
We then go into the regular list of AltNames. Note that in this example the first AltName
doesn't have a NomCode. Some entries in an AltNames list may have a NomCode and others may not.
<P><BR>
Correspondingly, if the first entry in the AltNames list has a non-empty name section, then there are no NomCodes
defined for Name or PLName.
<P><BR>
The catch is that there are two satellites which actually have colons in their names (Eu:CROPIS and RE:X xing).
Colons may occur in the Name and PLName field, but are not allowed in  names in the AltNames field.
That's ugly, I know.
</div>
</section>
<footer>
<br/>
<br/>
</footer>

---

[Report index](/space-objects-data-repository/report/) · [Database & Search](/space-objects-data-repository/database/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
