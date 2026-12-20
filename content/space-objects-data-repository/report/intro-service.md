---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-service/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/service.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>Launch Service Codes</H2>
The Launch Service codes are provided in the Groups column of the launch lists,
for orbital launches only.
<P><BR>
I apologize for the overloading of the Groups column with totally different meanings
in the orbital and suborbital cases. This denormalization was done purely for reasons
of compact formatting in my internal representation.
<P><BR>
The launch service code
encodes the type of launch service (govt., fully commercial etc.) and
customer (govt./commercial). To be used for statistical analysis of
commercial launch activity. The intent here is to capture some nuance
around 'commercial launches' - is the money really coming from
commercial activity or is it just more government space investment with
a different contracting model?
The launch service code is of the form
<PRE style="display:inline-block">
LST
</PRE>
or
<PRE style="display:inline-block">
LST/CT
</PRE>
or
<PRE style="display:inline-block">
LST/CT+CT
</PRE>
where LST is the
<B>launch service type</B>
and CT is the
<B>satellite customer type,</B>
as listed below.
<P><BR>
The LST codes (launch service types) are:
<TABLE BORDER=1>
<TR><TH>LST Code<TH>Launch Service Type<TH>Default CT</TR>
<TR><TD>G<TD>Government rocket<TD>G</TR>
<TR><TD>CG<TD>Commercial rocket operated on behalf of govt.<TD>G</TR>
<TR><TD>CO<TD>Commercially operated government-developed rocket<TD>C</TR>
<TR><TD>CX<TD>Commercial rocket and payload but end customer is govt<TD>C</TR>
<TR><TD>C<TD>Fully commercial rocket<TD>C</TR>
</TABLE>
<P><BR>
The CT codes (satellite customer types) are
<P><BR>
<TABLE BORDER=1>
<TR><TH>CT code<TH>Customer type</TR>
<TR><TD>G<TD>Government (of the rocket operator's country)</TR>
<TR><TD>OG<TD>Other government (foreign to the rocket operator)</TR>
<TR><TD>C<TD>Commercial</TR>
</TABLE>
<P><BR>
We distinguish between the government of the rocket operator's country
and other governments. For example, Thor Delta is a US rocket so if
it carries a US govt payload that's CT = G, but if it carries a Canadian
govt payload that's CT = OG.
Special cases include ESA/Arianespace rockets,
where ESA, the EU, and individual ESA member state governments all count as 'G';
for Rocket Lab both US and NZ count as 'G'.
<P><BR>
If the CT is the default CT for that LST, it can be omitted. Up to two
different CTs can apply to a different launch.
<P><BR>
Example 1: G - Government rocket with govt payload
<P><BR>
Example 2: CG/OG+C - Commercial rocket operated on behalf of govt,
carrying payload(s) for another govt and commercial payload(s).
<P><BR>

<H2>Megaconstellation flag</H2>
Following the launch service code in the same field, after a space, there may be an additional
single character denoting that this launch is a megaconstellation launch.
Current values of this character are M (the main megaconstellatons), m and c (different
cases of marginal megaconstellations, that I've introduced to help my own filtering).
</div>
</section>
<footer>
<br/>
<br/>
</footer>

---

[Report index](/space-objects-data-repository/report/) · [Database & Search](/space-objects-data-repository/database/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
