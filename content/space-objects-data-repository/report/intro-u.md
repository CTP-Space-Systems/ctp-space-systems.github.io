---
title: "GCAT: General Catalog of Artificial Space Objects — GCAT Report"
date: 2026-12-20
description: "GCAT documentation replicated CC-BY, McDowell."
url: /space-objects-data-repository/report/intro-u/
draft: false
---

*Replicated from GCAT documentation ([source](https://planet4589.org/space/gcat/web/intro/u.html)), CC-BY 4.0, Jonathan C. McDowell. Presented in CTP Space Systems look; wording is the source report.*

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

<H2>Uncataloged ('U') Launches</H2>

<H2>The U designation</H2>
In the
<A HREF="../intro/desig.html">launch designations</A>
section we mention the 'U' entries. These are launches
for which I assign designations for the form 1969-U01, etc. They are launches which are
not in the usual lists of orbital launches, but which are close to making the cut for various reasons,
and most of them are pretty interesting.
<P><BR>
Orbital launches usually have international designations (`COSPAR designations').
Assignment of these designations was delegated in the early 1960s by the UN COSPAR to the World Data
Center A for Rockets and Satellites, who at some point further delegated it to NORAD,
today in the form of the US Space Force 18th Space Control Squadron.
<P><BR>
The traditional rule was that any launch from the Earth which resulted in an object completing one or more
orbits of the Earth would receive a designation. This rule has not always been followed.
<P><BR>
I assign U designations for several categories of launch that I consider interesting:
<UL>
<LI> 'Skipped launches': Launches which should have received international designations but did not, either because
the US failed to track them or because the rule was not followed.
<LI> 'Marginal orbit': Attempted orbital launches which failed to reach a sustained orbit, but fell just
short; typically perigee between -500  km and +100 km. Since the exact orbit attained is often uncertain,
I have tended to be inclusive when deciding whether to assign such launches a 'U' rather than an 'F' designation.
You can think of this category as a way to pull out `interesting' launch failures that were really close to succeeding, as
opposed to ones that blew up just above the pad.
<LI> 'Suborbital with orbital energy': Suborbital launches that have a high apogee (more than a few thousand kilometres) have
a total energy (kinetic plus potential) that is greater than a low orbit satellite, in contrast to the
vast majority of suborbital sounding rocket and missile flights which are well short of orbital energy.
Thus, these are `interesting' suborbital launches than are in some sense close to being orbital.
<LI> 'Reentry with orbital energy':  suborbital launches with stages that fire their payload down fast into the atmosphere to
test reentry behaviour. In some cases these even have escape velocity, but going in the `wrong' direction. They may only
traverse a small segment of the indicated orbit; for example the orbital parameters of Meteor 4/5 have a large apogee
but the vehicle didn't ever get to that apogee, flying on a small segment of the downward arc of the orbit with a maximum
actual altitude of 110 km.
<LI> 'Extraterrestrial launches': launches from worlds other than the Earth. (So far, that's just the Moon).
`Worlds' here means large (self-gravitatingly round) bodies; departures from comets and small asteroids
are considered equivalent to undockings rather than launches and are not given separate launch designations.
</UL>
For convenience, here is an annotated table of all the U launches. 'Actual Apo' indicates the actual maximum
height above Earth reached. 'Orbit Peri' and 'Orbit Apo'
define the orbit that the spacecraft was on for at least a few moments, even if they did not reach either orbit extreme.
Recall that negative apogees represent hyperbolic
(above escape velocity) trajectories, albeit in this case heading downwards into the atmosphere.
<P><BR>
The `Launch code' is the first letter of the launch code in the GCAT launch lists, O for orbital and so on.
<P><BR>
The C3 value, usually used for Earth escape launches, is a measure of the orbital binding energy per unit mass, in km**2/s**2 or (equivalently) MJ/kg;
the SpE value is the total kinetic plus potential energy per unit mass, in the same units;  the two are not independent,
as SpE = 0.5* C3 + 62.5. C3 is negative for objects bound to Earth and positive if they have escape velocity; SpE is always positive
and I find it more intuitive for the marginal-orbit cases.
<TABLE BORDER=1>
<TR><TH>Designation<TH>Launch Date<TH>Launch Vehicle<TH>Site<TH>Payload<TH>Orbit Peri<TH>Orbit Apo<TH>Orbit inc<TH>Actual Apo<TH>Central Body<TH>U Type<TH>Launch code<TH>C3<TH>SpE<TH>Description</TR>
<TR><TD>1957-U01<TD>1957 Oct 17 0505<TD>Aerobee USAF 88<TD>Holloman ADC<TD>USAF 88 Charge A<TD>-2000?<TD>-20000?<TD>90.0<TD>114 <TD>Earth<TD>Energy<TD>R<TD>86.2<TD>105.6<TD>Artifical meteor (Poulter pellet)</TR>
<TR><TD>1958-U01<TD>1958 Sep 26 1538<TD>Vanguard SLV-3<TD>Canaveral LC18A<TD>Vanguard Cloud Cover Satellite<TD>65<TD>425<TD>32.8<TD>425     <TD>Earth<TD>Marginal<TD>O<TD>-60.2<TD>32.4<TD>Satellite, positive perigee</TR>
<TR><TD>1959-U01<TD>1959 Jun 25 2247<TD>Thor Agena A 179<TD>Vandenberg 75-3-5<TD>CORONA C-1/FTV 1023<TD>80?<TD>170?<TD>86.3<TD>170?  <TD>Earth<TD>Marginal<TD>O<TD>-61.3<TD>31.9<TD>Satellite, positive perigee</TR>
<TR><TD>1960-U01<TD>1960 Apr 15 1506<TD>Vostok-L L1-9<TD>Baykonur LC1/5<TD>Luna E-3 No. 1<TD>50?<TD>200000?<TD>65.0<TD>200000? <TD>Earth<TD>Skipped/Energy<TD>O<TD>-3.8<TD>60.6<TD>Failed lunar probe</TR>
<TR><TD>1960-U02<TD>1960 Sep 21 1301<TD>Blue Scout Jr D-1<TD>Canaveral LC18A<TD>D-1 Probe<TD>-5040<TD>26709<TD>30.0?<TD>26709  <TD>Earth<TD>Energy<TD>H<TD>-23.2<TD>50.9<TD>Space physics probe</TR>
<TR><TD>1960-U03<TD>1960 Oct  4 1523<TD>Scout X-1 ST-2<TD>Wallops LA3<TD>ST-2 Probe<TD>-4400<TD>5630<TD>38.0?<TD>5630  <TD>Earth<TD>Energy<TD>H<TD>-57.0<TD>34.0<TD>Space physics probe</TR>
<TR><TD>1961-U01<TD>1961 Aug 17 1429<TD>Blue Scout Jr D-1<TD>Canaveral LC18A<TD>O-1 Probe<TD>-5000?<TD>100000?<TD>30.0?<TD>100000?<TD>Earth<TD>Energy<TD>H<TD>-7.4<TD>58.8<TD>Space physics probe, apogee unconfirmed</TR>
<TR><TD>1961-U02<TD>1961 Apr 21 0556<TD>Trailblazer I<TD>Wallops<TD>Trailblazer 1g<TD>-6166<TD>18199<TD>106.10<TD>283<TD>Earth<TD>Reentry<TD>R<TD>-32.2<TD>46.4<TD>Artificial meteor</TR>
<TR><TD>1961-U03<TD>1961 Oct 19 1738<TD>Scout X-1 ST-7<TD>Wallops LA3<TD>ST-7 Probe<TD>-5022<TD>6855<TD>32.0<TD>6855   <TD>Earth<TD>Energy<TD>H<TD>-54.6<TD>35.2<TD>Space physics probe</TR>
<TR><TD>1961-U04<TD>1961 Dec  4 0400<TD>Blue Scout Jr O-2<TD>Point Arguello LC-A<TD>O-2 Probe<TD>-300?<TD>44400<TD>94.0?<TD>44400   <TD>Earth<TD>Energy<TD>H<TD>-14.0<TD>55.5<TD>Space physics probe</TR>
<TR><TD>1962-U01<TD>1962 Mar 29 0727<TD>Scout X-2 ST-9<TD>Wallops LA3<TD>ST-9 Probe<TD>-5540<TD>6290<TD>38.0?<TD>6290  <TD>Earth<TD>Energy<TD>H<TD>-59.0<TD>33.0<TD>Space physics probe</TR>
<TR><TD>1962-U02<TD>1962 May  6 0541<TD>Trailblazer 2<TD>Wallops<TD>Meteor 1 pellet<TD>-6251<TD>-54735<TD>104.3<TD>280 <TD>Earth<TD>Reentry<TD>R<TD>16.5<TD>70.8<TD>Artificial meteor</TR>
<TR><TD>1962-U03<TD>1962 Aug 31 1625<TD>Scout X-3A S114<TD>Wallops LA3<TD>Reentry 2<TD>-6000<TD>7000<TD>38.0<TD>217   <TD>Earth<TD>Reentry<TD>R<TD>-58.0<TD>33.5<TD>Reentry test</TR>
<TR><TD>1963-U01<TD>1963 Jul 30 1616<TD>Blue Scout Jr 22-1<TD>Canaveral LC18A<TD>AFCRL-1/21<TD>-1840?<TD>11100<TD>31.0<TD>11100    <TD>Earth<TD>Energy<TD>H<TD>-36.2<TD>44.4<TD>Space physics probe</TR>
<TR><TD>1964-U01<TD>1964 Mar 12 0417<TD>Nike Cajun<TD>Wallops<TD>Meteor 2/3<TD>-6160<TD>12200<TD>105.6<TD>100 <TD>Earth<TD>Reentry<TD>R<TD>-42.4<TD>41.3<TD>Artificial meteor</TR>
<TR><TD>1964-U02<TD>1964 Apr 14 2142<TD>Atlas 263D<TD>Kennedy LC12<TD>FIRE 1<TD>-219<TD>-51626<TD>32.1<TD>840  <TD>Earth<TD>Reentry<TD>R<TD>20.4<TD>72.7<TD>Reentry test for Apollo</TR>
<TR><TD>1964-U03<TD>1964 Apr 21 1850<TD>Thor Ablestar 379/AB014<TD>Vandenberg 75-1-1<TD>Transit VBN-3<TD>50?<TD>500?<TD>90.0<TD>500?  <TD>Earth<TD>Marginal<TD>O<TD>-59.9<TD>32.5<TD>Satellite, positive perigee</TR>
<TR><TD>1964-U04<TD>1964 Aug 18 0605<TD>Scout X-4A S129R<TD>Wallops LA3<TD>Reentry 4<TD>-117<TD>5069<TD>48.0<TD>183   <TD>Earth<TD>Reentry<TD>R<TD>-45.0<TD>40.0<TD>Reentry test</TR>
<TR><TD>1964-U05<TD>1964 Nov  7 0138<TD>Nike Cajun<TD>Wallops<TD>Meteor 4/5<TD>-6100?<TD>241000<TD>106.0<TD>110<TD>Earth<TD>Reentry<TD>R<TD>-3.2<TD>60.9<TD>Artificial meteor</TR>
<TR><TD>1965-U01<TD>1965 Dec 16 1409<TD>R-36O U22502-01L<TD>Baykonur LC67/21<TD>OGCh No. 01L<TD>-650?<TD>220<TD>64.5<TD>220   <TD>Earth<TD>Marginal<TD>N<TD>-64.7<TD>30.2<TD>Weapons test flight</TR>
<TR><TD>1965-U02<TD>1965 Jan 19 1404<TD>Titan II GLV-2<TD>Kennedy LC19<TD>Gemini GT-2<TD>-48<TD>493 <TD>31.7<TD>493   <TD>Earth<TD>Marginal<TD>N<TD>-60.4<TD>32.3<TD>Spaceship test flight</TR>
<TR><TD>1965-U03<TD>1965 May  4 0550<TD>Nike Cajun<TD>Wallops<TD>Meteor 6/7<TD>-6100?<TD>241000<TD>105.0<TD>110<TD>Earth<TD>Reentry<TD>R<TD>-3.2<TD>60.9<TD>Artificial meteor</TR>
<TR><TD>1965-U04<TD>1965 May 22 2155<TD>Atlas 264D<TD>Kennedy LC12<TD>FIRE 2<TD>-234<TD>-65491<TD>32.5<TD>825 <TD>Earth<TD>Reentry<TD>R<TD>15.1<TD>70.0<TD>Reentry test for Apollo</TR>
<TR><TD>1965-U05<TD>1965 Mar 30 1609<TD>Blue Scout Jr 22-4<TD>Kennedy LC18A<TD>AFRCL-35<TD>-1250?<TD>16100?<TD>30.0?<TD>16100?<TD>Earth<TD>Energy<TD>H<TD>-28.9<TD>48.1<TD>Space physics probe</TR>
<TR><TD>1965-U06<TD>1965 Apr  9 1810<TD>Blue Scout Jr 22-9<TD>Kennedy LC18A<TD>AFWL-14<TD>-3300?<TD>25500<TD>30.0<TD>25500  <TD>Earth<TD>Energy<TD>H<TD>-22.8<TD>51.1<TD>Space physics probe</TR>
<TR><TD>1965-U07<TD>1965 May 12 1602<TD>Blue Scout Jr 22-8<TD>Kennedy LC18A<TD>AFCRL-335<TD>-2000?<TD>15640<TD>30.0<TD>15640  <TD>Earth<TD>Energy<TD>H<TD>-30.2<TD>47.4<TD>Space physics probe</TR>
<TR><TD>1965-U08<TD>1965 Jun  9 1626<TD>Blue Scout Jr 22-5<TD>Kennedy LC18A<TD>AFWL-304<TD>-1200?<TD>17533<TD>30.0<TD>17533 <TD>Earth<TD>Energy<TD>H<TD>-27.4<TD>48.8<TD>Space physics probe</TR>
<TR><TD>1966-U01<TD>1966 Feb  5 1219<TD>R-36O U22502-02L<TD>Baykonur LC67/21<TD>OGCh No. 02L<TD>-650?<TD>220<TD>64.5<TD>220 <TD>Earth<TD>Marginal<TD>N<TD>-64.7<TD>30.2<TD>Weapons test flight</TR>
<TR><TD>1966-U02<TD>1966 May 19 1930<TD>R-36O U22502-04L<TD>Baykonur LC67/21<TD>OGCh No. 04L<TD>-650?<TD>220<TD>64.5<TD>220 <TD>Earth<TD>Marginal<TD>N<TD>-64.7<TD>30.2<TD>Weapons test flight</TR>
<TR><TD>1966-U03<TD>1966 Feb 10 0055<TD>Scout X-4A S141C<TD>Wallops LA3A<TD>Reentry E<TD>-1500?<TD>4300?<TD>47.0<TD>175<TD>Earth<TD>Reentry<TD>R<TD>-51.3<TD>36.9<TD>Reentry test</TR>
<TR><TD>1966-U04<TD>1966 Feb 26 1612<TD>Saturn IB SA-201<TD>Kennedy LC34<TD>Apollo AS-201<TD>-565<TD>1674<TD>30.7<TD>493 <TD>Earth<TD>Marginal<TD>N<TD>-57.5<TD>33.8<TD>Reentry test of Apollo CM</TR>
<TR><TD>1966-U05<TD>1966 Mar 18 0115<TD>Trailblazer 2<TD>Wallops<TD>Meteor 8<TD>-6100?<TD>136000<TD>107.0<TD>280<TD>Earth<TD>Reentry<TD>R<TD>-5.6<TD>59.7<TD>Artificial meteor</TR>
<TR><TD>1966-U06<TD>1966 Aug 25 1715<TD>Uprated Saturn I SA-202<TD>Kennedy LC34<TD>Apollo AS-202<TD>59<TD>4082<TD>31.4<TD>1143 <TD>Earth<TD>Marginal<TD>N<TD>-47.2<TD>38.9<TD>Flight and reentry test of Apollo CSM</TR>
<TR><TD>1966-U07<TD>1966 Sep 17 0157<TD>Nike Cajun<TD>Wallops<TD>Meteor 9<TD>-6080?<TD>-146000<TD>107.0<TD>110<TD>Earth<TD>Reentry<TD>R<TD>5.72<TD>65.4<TD>Artificial meteor</TR>
<TR><TD>1966-U08<TD>1966 Dec 21 2215<TD>Atlas SLV-3 7001<TD>Vandenberg SLC3E<TD>SV-5D FV-1<TD>-1179 <TD>170 <TD>145.3<TD>170 <TD>Earth<TD>Marginal<TD>N<TD>-67.9<TD>28.6<TD>Lifting body test</TR>
<TR><TD>1967-U01<TD>1967 Feb 14 0552<TD>Trailblazer 2<TD>Wallops<TD>Meteor 10<TD>-5792<TD>-12485<TD>109.4<TD>280 <TD>Earth<TD>Reentry<TD>R<TD>144.4<TD>134.7<TD>Artificial meteor</TR>
<TR><TD>1967-U02<TD>1967 Mar  5 2305<TD>Atlas SLV-3 7002<TD>Vandenberg SLC3E<TD>SV-5D FV-2<TD>-562<TD>201<TD>145.2<TD>201  <TD>Earth<TD>Marginal<TD>N<TD>-64.3<TD>30.3<TD>Lifting body test</TR>
<TR><TD>1967-U03<TD>1967 Apr 20 0135<TD>Atlas SLV-3 7003<TD>Vandenberg SLC3E<TD>SV-5D FV-3<TD>-488<TD>211<TD>144.6<TD>211  <TD>Earth<TD>Marginal<TD>N<TD>-63.9<TD>30.6<TD>Lifting body test</TR>
<TR><TD>1967-U04<TD>1967 Oct 19 1733<TD>Scout B S159C<TD>Wallops LA3A<TD>RAM C-1<TD>-1355?<TD>2011?<TD>39.9<TD>217<TD>Earth<TD>Reentry<TD>R<TD>-59.4<TD>32.8<TD>Reentry test</TR>
<TR><TD>1968-U01<TD>1968 May 20 2205<TD>R-36O Ya22500-18L<TD>Baykonur LC162/36<TD>OGCh No. 18LU<TD>-200?<TD>200?<TD>49.7<TD>200?   <TD>Earth<TD>Marginal<TD>N<TD>-62.5<TD>31.3<TD>Weapons test flight</TR>
<TR><TD>1968-U02<TD>1968 May 27 2315<TD>R-36O Ya22501-19L<TD>Baykonur LC161/35<TD>OGCh No. 19LU<TD>-200?<TD>200?<TD>49.7<TD>200?  <TD>Earth<TD>Marginal<TD>N<TD>-62.5<TD>31.3<TD>Weapons test flight</TR>
<TR><TD>1968-U03<TD>1968 Aug 22 1516<TD>Scout B S168C<TD>Wallops LA3A<TD>RAM C-2<TD>-1850?<TD>1420?<TD>41.8<TD>221 <TD>Earth<TD>Reentry<TD>R<TD>-64.7<TD>30.2<TD>Reentry test</TR>
<TR><TD>1969-U01<TD>1969 Jul 21 1754<TD>LM 5 Ascent Stage<TD>Tranquility Base<TD>LM 5 Eagle<TD>17<TD>91<TD>161.8<TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Human lunar return</TR>
<TR><TD>1969-U02<TD>1969 Nov 20 1425<TD>LM 6 Ascent Stage<TD>Surveyor 3 Site<TD>LM 6 Intrepid<TD>19<TD>95<TD>144.1<TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Human lunar return</TR>
<TR><TD>1969-U03<TD>1969 Jan 25 1114<TD>Tsiklon-2A No. 12L<TD>Baykonur LC90/19<TD>US-A No. 212<TD>-50?<TD>245?<TD>65.1<TD>245?  <TD>Earth<TD>Marginal<TD>O<TD>-61.5<TD>31.7<TD>Satellite launch failure</TR>
<TR><TD>1970-U01<TD>1970 Sep 21 0743<TD>E-8-5 VS<TD>Luna-16 site,Mare Fecunditatis<TD>E-8-5 No. 406 VA<TD>?<TD>400000?<TD><TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Robotic sample return</TR>
<TR><TD>1970-U02<TD>1970 Jun 12 0110<TD>Europa I F-9<TD>Woomera LA6A<TD>ELDO STV 3<TD>-744<TD>673<TD>84.1<TD>673 <TD>Earth<TD>Marginal<TD>O<TD>-62.8<TD>31.1<TD>Satellite launch failure</TR>
<TR><TD>1970-U03<TD>1970 Nov 30 2240<TD>Atlas Centaur AC-21<TD>Kennedy LC36B<TD>OAO B<TD>-50?<TD>600?<TD>35.0<TD>600? <TD>Earth<TD>Marginal<TD>O<TD>-59.9<TD>32.5<TD>Satellite launch failure</TR>
<TR><TD>1971-U01<TD>1971 Feb  6 1848<TD>LM 8 Ascent Stage<TD>Fra Mauro Base<TD>LM 8 Antares<TD>17<TD>113<TD>167.9<TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Human lunar return</TR>
<TR><TD>1971-U02<TD>1971 Aug  2 1711<TD>LM 10 Ascent Stage<TD>Hadley Base<TD>LM 10 Falcon<TD>3<TD>63<TD>143.4<TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Human lunar return</TR>
<TR><TD>1971-U03<TD>1971 Sep 20 2331<TD>Scout B S166C<TD>Wallops LA3A<TD>Barium Ion Cloud<TD>-4600<TD>32100<TD>38.9<TD>32100 <TD>Earth<TD>Energy<TD>H<TD>-19.8<TD>52.6<TD>Space physics probe</TR>
<TR><TD>1972-U01<TD>1972 Feb 22 2258<TD>E-8-5 VS<TD>Luna-20 site, Apollonius C<TD>E-8-5 No. 408 VA<TD>?<TD>400000?<TD><TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Robotic sample return</TR>
<TR><TD>1972-U02<TD>1972 Apr 24 0125<TD>LM 11 Ascent Stage<TD>Descartes Base<TD>LM 11 Orion<TD>28<TD>108<TD>172.0<TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Human lunar return</TR>
<TR><TD>1972-U03<TD>1972 Dec 14 2254<TD>LM 12 Ascent Stage<TD>Taurus-Littrow Base<TD>LM 12 Challenger<TD>21<TD>114<TD>?  <TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Human lunar return</TR>
<TR><TD>1973-U01<TD>1973 Apr 25 0910<TD>Tsiklon-2 No. 17L<TD>Baykonur LC90<TD>US-A No. 314<TD>-800?<TD>250?<TD>65.0<TD>250?<TD>Earth<TD>Marginal<TD>O<TD>-65.3<TD>29.8<TD>Satellite launch failure</TR>
<TR><TD>1973-U02<TD>1973 May 21 0847<TD>Diamant B No. 5<TD>Kourou ELD<TD>D-5A/D-5B<TD>40?<TD>300<TD>20.0<TD>300?<TD>Earth<TD>Marginal<TD>O<TD>-60.9<TD>32.1<TD>Satellite launch failure, positive perigee</TR>
<TR><TD>1976-U01<TD>1976 Aug 19 0525<TD>E-8-5 VS<TD>Luna-24 site, Mare Crisium<TD>E-8-5 No. 413 VA<TD>?<TD>400000?<TD><TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Robotic sample return</TR>
<TR><TD>1976-U02<TD>1976 Jun 18 1141<TD>Scout D-1 No. S193C<TD>Wallops LA3A<TD>Gravity Probe A<TD>-6263<TD>10230<TD>39.4<TD>10230<TD>Earth<TD>Energy<TD>H<TD>-47.7<TD>38.7<TD>Physics experiment probe</TR>
<TR><TD>1979-U01<TD>1979 Oct 12 1230<TD>Soyuz-U 77025-419<TD>Plesetsk LC43/3<TD>Argon (Zenit-6) No. 12L<TD>-200?<TD>200?<TD>72.9<TD>200<TD>Earth<TD>Marginal<TD>O<TD>-62.5<TD>31.3<TD>Satellite launch failure</TR>
<TR><TD>1980-U01<TD>1980 Dec  9 0718<TD>Atlas 68E<TD>Vandenberg SLC3W<TD>NRO PARCAE 4<TD>-1000?<TD>1050?<TD>63.5<TD>1050? <TD>Earth<TD>Marginal<TD>O<TD>-62.3<TD>31.4<TD>Satellite launch failure</TR>
<TR><TD>1987-U01<TD>1987 May 15 1730<TD>Energiya No. L1506SL<TD>Baykonur LC250<TD>Skif-DM<TD>-15<TD>155<TD>64.6<TD>155<TD>Earth<TD>Marginal<TD>O<TD>-61.8<TD>31.6<TD>Satellite launch failure</TR>
<TR><TD>1995-U01<TD>1995 Jan 15 1345<TD>Mu-3S-II M-3S2-8<TD>Kagoshima Mu<TD>EXPRESS<TD>110<TD>245<TD>31.0<TD>245 <TD>Earth<TD>Skipped<TD>O<TD>-60.8<TD>32.1<TD>Made 3 orbits but not tracked</TR>
<TR><TD>2000-U01<TD>2000 Feb 10 0130<TD>M-V-4<TD>Kagoshima M-V<TD>ASTRO-E<TD>80?<TD>410<TD>31.3<TD>410<TD>Earth<TD>Marginal<TD>O<TD>-60.2<TD>32.4<TD>Satellite launch failure, possibly positive perigee</TR>
<TR><TD>2001-U01<TD>2001 Sep 21 1849<TD>Taurus 2110 T6<TD>Vandenberg 576E<TD>Orbview-4/QuikTOMS<TD>-50?<TD>427<TD>97.3<TD>427<TD>Earth<TD>Marginal<TD>O<TD>-60.7<TD>32.1<TD>Satellite launch failure</TR>
<TR><TD>2003-U01<TD>2003 Sep 16 1030<TD>KT-1<TD>Taiyuan<TD>KT-1 test payload<TD>112?<TD>307<TD>92.0<TD>307<TD>Earth<TD>Marginal<TD>O<TD>-60.5<TD>32.2<TD>Satellite launch failure, possibly positive perigee</TR>
<TR><TD>2004-U01<TD>2004 Nov 8 1830<TD>Soyuz-2-1A No. 001<TD>Plesetsk LC43/4<TD>Oblik No. 103<TD>-150?<TD>180?<TD>82.5?<TD>180? <TD>Earth<TD>Marginal<TD>O<TD>-62.4<TD>31.3<TD>Suborbital launch vehicle test</TR>
<TR><TD>2013-U01<TD>2013 May 13 1258<TD>DF-21?<TD>Xichang<TD>Kunpeng-7<TD>-3000?<TD>10000?<TD>32.0<TD>10000? <TD>Earth<TD>Energy<TD>H<TD>-40.4?<TD>42.3?<TD>Launch vehicle test, orbit uncertain</TR>
<TR><TD>2015-U01<TD>2015 Feb 11 1340<TD>Vega VV04<TD>Kourou ZLV<TD>AVUM VV04<TD>220<TD>430<TD>5.4<TD>430 <TD>Earth<TD>Skipped<TD>O<TD>-59.5<TD>32.8<TD>AVUM stage completed more than one orbit, IXV orbit 76 x 416</TR>
<TR><TD>2020-U01<TD>2020 Nov 17 0152<TD>Vega VV17<TD>Kourou ZLV<TD>SEOSAT/Taranis<TD>-500?<TD>250?<TD>98.5<TD>250?<TD>Earth<TD>Marginal<TD>O<TD>-63.7<TD>30.6<TD>Satellite launch failure</TR>
<TR><TD>2020-U02<TD>2020 Dec  3 1510<TD>CE-5 SSQ<TD>Louville Omega N<TD>Chang'e-5 Shangsheng Qi<TD>15<TD>181<TD>42.4<TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Robotic sample return</TR>
<TR><TD>2021-U01<TD>2021 Jul 27<TD>Chang Zheng 2C<TD>Taiyuan?<TD>CZ Orbital RV<TD>100?<TD>200?<TD>137?<TD>200?<TD>Earth<TD>Skipped/Marginal<TD>O<TD>-61.1<TD>32.0<TD>Weapons test flight</TR>
<TR><TD>2022-U01<TD>2022 Mar 24 0534<TD>Hwasong-15?<TD>Sunan<TD>HS-17 RV<TD>-6261<TD>6200<TD>41.3<TD>6200<TD>Earth<TD>Energy<TD>L<TD>-62.70<TD>31.1<TD>Lofted ICBM test flight</TR>
<TR><TD>2022-U02<TD>2022 Aug  7 0348<TD>SSLV-D1<TD>Satish Dawah FLP<TD>EOS-02/AzaadiSAT<TD>76<TD>356<TD>41.6?<TD>356<TD>Earth<TD>Marginal<TD>O<TD>-60.5<TD>32.3<TD>Satellite launch failure, positive perigee</TR>
<TR><TD>2022-U03<TD>2022 Nov 18 0114<TD>Hwasong-15?<TD>Sunan<TD>HS-17 RV<TD>-6260<TD>6100<TD>41.6<TD>6100<TD>Earth<TD>Energy<TD>L<TD>-63.30<TD>30.9<TD>Lofted ICBM test flight</TR>
<TR><TD>2023-U01<TD>2023 Feb 18 0822<TD>Hwasong-15?<TD>Sunan<TD>HS-17 RV<TD>-6260<TD>5768<TD>41.6<TD>5768<TD>Earth<TD>Energy<TD>L<TD>-65.07<TD>30.0<TD>Lofted ICBM test flight</TR>
<TR><TD>2023-U02<TD>2023 Mar 15 2210<TD>Hwasong-17?<TD>Sunan<TD>HS-17 RV<TD>-6260?<TD>5800?<TD>41.6<TD>5800?<TD>Earth<TD>Energy<TD>L<TD>-65.07<TD>30.0<TD>Lofted ICBM test flight</TR>
<TR><TD>2023-U03<TD>2023 Jul 12 0059<TD>Hwasong-18<TD>Pyongyang<TD>HS-18 RV<TD>-6260?<TD>6648<TD>41.6<TD>6648<TD>Earth<TD>Energy<TD>L<TD>-60.70<TD>32.1<TD>Lofted ICBM test flight</TR>
<TR><TD>2023-U04<TD>2023 Dec 17 2324<TD>Hwasong-18<TD>Pyongyang<TD>HS-18 RV<TD>-6260?<TD>6518<TD>41.6<TD>6518<TD>Earth<TD>Energy<TD>L<TD>-61.3<TD>31.9<TD>Lofted ICBM test flight</TR>
<TR><TD>2024-U01<TD>2024 Mar 14 1325<TD>Starship<TD>Starbase<TD>Ship 28<TD>-50?<TD>234<TD>26.50<TD>234<TD>Earth<TD>Marginal<TD>N<TD>-61.61<TD>31.69<TD>Launch vehicle test</TR>
<TR><TD>2024-U02<TD>2024 Jun  3 2338<TD>CE-6 SSQ<TD>Apollo Basin S<TD>Chang'e-6 Shangsheng Qi<TD>15<TD>180<TD>43.0 <TD><TD>Moon<TD>ExtraT<TD>X<TD>-<TD>-<TD>Robotic sample return</TR>
<TR><TD>2024-U03<TD>2024 Jun  6 1250<TD>Starship<TD>Starbase<TD>Ship 29<TD>-15?<TD>213<TD>26.80<TD>213<TD>Earth<TD>Marginal<TD>O<TD>-61.54<TD>31.73<TD>Launch vehicle test</TR>
<TR><TD>2024-U04<TD>2024 Oct 13 1225<TD>Starship<TD>Starbase<TD>Ship 30<TD>-15?<TD>212<TD>26.80<TD>212<TD>Earth<TD>Marginal<TD>O<TD>-61.54<TD>31.72<TD>Launch vehicle test</TR>
<TR><TD>2024-U05<TD>2024 Oct 30 2211<TD>Hwasong-19<TD>Pyongyang<TD>HS-19 RV<TD>-6243?<TD>7687<TD>42.0<TD>7687<TD>Earth<TD>Energy<TD>L<TD>-56.14<TD>34.43<TD>Lofted ICBM test flight</TR>
<TR><TD>2024-U06<TD>2024 Nov 19 2200<TD>Starship<TD>Starbase<TD>Ship 31<TD>50<TD>228<TD>26.3<TD>190<TD>Earth<TD>Marginal<TD>O<TD>-61.16<TD>31.91<TD>Launch vehicle test</TR>
<TR><TD>2025-U01<TD>2025 Apr 29 1337<TD>Firefly Alpha<TD>Vandenberg<TD>LM-400-TD<TD>-250?<TD>320<TD>85.0<TD>320<TD>Earth<TD>Marginal<TD>O<TD>-62.15<TD>31.42<TD>Satellite launch failure</TR>
<TR><TD>2025-U02<TD>2025 May 27 2336<TD>Starship <TD>Starbase<TD>Ship 35<TD>5?<TD>189<TD>26.3<TD>189<TD>Earth<TD>Marginal<TD>O<TD>-61.56<TD>31.72<TD>Launch vehicle test</TR>
<TR><TD>2025-U03<TD>2025 Aug 26 2330<TD>Starship <TD>Starbase<TD>Ship 37<TD>2?<TD>192<TD>26.3<TD>189<TD>Earth<TD>Marginal<TD>O<TD>-61.56<TD>31.72<TD>Launch vehicle test</TR>
<TR><TD>2025-U04<TD>2025 Oct 13 2323<TD>Starship <TD>Starbase<TD>Ship 38<TD>-1?<TD>192<TD>26.3<TD>189<TD>Earth<TD>Marginal<TD>O<TD>-61.57<TD>31.71<TD>Launch vehicle test</TR>
<TR><TD>2025-U05<TD>2025 Nov 10 0403<TD>Gushenxing-1<TD>Jiuquan<TD>Jixing GF04C<TD>-470?<TD>540?<TD>97.6<TD>540?<TD>Earth<TD>Marginal<TD>O<TD>-62.11<TD>31.44<TD>Launch vehicle test</TR>
<TR><TD>2025-U06<TD>2025 Nov 22 0151<TD>H-3 22S<TD>Tanegashima<TD>Michibiki-5<TD>109<TD>441<TD>30.1<TD>441<TD>Earth<TD>Marginal<TD>O<TD>-59.91<TD>32.54<TD>Satellite launch failure</TR>
<TR><TD>2026-U01<TD>2026 Apr 30 1800<TD>Soyuz-5<TD>Baykonur<TD>GMM<TD>-100?<TD>200?<TD>65.0<TD>200<TD>Earth<TD>Marginal<TD>O<TD>-62.01<TD>31.49<TD>Launch vehicle test</TR>
<TR><TD>2026-U02<TD>2026 May 22 2230<TD>Starship V3<TD>Starbase<TD>Ship 39<TD>-7?<TD>191<TD>26.5<TD>191<TD>Earth<TD>Marginal<TD>O<TD>-61.61<TD>31.69<TD>Launch vehicle test</TR>
<TR><TD>2026-U03<TD>2026 Jun 23 1053<TD>Falcon 9<TD>Canaveral<TD>Starfall Demo<TD>900<TD>900<TD>52<TD>900<TD>Earth<TD>Skipped<TD>O<TD>-54.77<TD>35.11<TD>Orbited 2 revs</TR>
<TR><TD>2026-U04<TD>2026 Jul 24 2251<TD>Starship V3<TD>Starbase<TD>Ship 40<TD>8?<TD>195<TD>26.5<TD>191<TD>Earth<TD>Marginal<TD>O<TD>-61.52<TD>31.74<TD>Launch vehicle test</TR>
<TR><TD>2026-U05<TD>2026 Sep  1 0200<TD>Zhishenxing-1<TD>Jiuquan<TD>ZSX-1 Test<TD>100?<TD>200?<TD>97.5?<TD>200?<TD>Earth<TD>Skipped<TD>O<TD>-61.06?<TD>31.97?<TD>Launch vehicle test</TR>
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
