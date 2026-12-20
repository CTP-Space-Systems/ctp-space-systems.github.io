---
title: "GCAT Database — Search & Download"
date: 2026-12-20
description: "Entire GCAT database replicated: 38 TSV catalogs, 553,864 rows, searchable in browser, CC-BY McDowell."
url: /space-objects-data-repository/database/
draft: false
---

## The entire GCAT database, replicated here

**38 catalogs · 553,864 rows · 119.6 MB of TSV data** — GCAT Release 1.8.9, data update 2026 Dec 19, replicated Dec 20, 2026 under Creative Commons CC-BY 4.0 with citation to Jonathan C. McDowell.

Pick a catalog, it loads (compressed) into your browser, then search any name, designation, owner, vehicle or status. Nothing leaves your device.

<div id="gcat-search" style="margin:1em 0">
<label>Catalog <select id="gcat-cat" style="max-width:100%"><option value="/data/gcat/tsv/cat/auxcat.tsv.gz">auxcat — Auxiliary catalog (12,102 rows)</option><option value="/data/gcat/tsv/cat/csocat.tsv.gz">csocat — Complementary catalog (820 rows)</option><option value="/data/gcat/tsv/cat/deepcat.tsv.gz">deepcat — Deep-space catalog (1,246 rows)</option><option value="/data/gcat/tsv/cat/deepindex.tsv.gz">deepindex — Deep-space cross-index (1,245 rows)</option><option value="/data/gcat/tsv/cat/ecat.tsv.gz">ecat — Event catalog (7,529 rows)</option><option value="/data/gcat/tsv/cat/ftocat.tsv.gz">ftocat — Failed-to-orbit catalog (1,847 rows)</option><option value="/data/gcat/tsv/cat/hcocat.tsv.gz">hcocat — Heliocentric Register (1,001 rows)</option><option value="/data/gcat/tsv/cat/landercat.tsv.gz">landercat — Lunar & Planetary landings (471 rows)</option><option value="/data/gcat/tsv/cat/lcat.tsv.gz">lcat — Endoatmospheric / Low catalog (81,777 rows)</option><option value="/data/gcat/tsv/cat/lprcat.tsv.gz">lprcat — Lunar & Planetary Register (2,682 rows)</option><option value="/data/gcat/tsv/cat/pauxcat.tsv.gz">pauxcat — Payloads — Auxiliary (2,571 rows)</option><option value="/data/gcat/tsv/cat/pdeepcat.tsv.gz">pdeepcat — Payloads — Deep (13 rows)</option><option value="/data/gcat/tsv/cat/pftocat.tsv.gz">pftocat — Payloads — Failed to orbit (944 rows)</option><option value="/data/gcat/tsv/cat/plcat.tsv.gz">plcat — Payloads — Low (64 rows)</option><option value="/data/gcat/tsv/cat/prcat.tsv.gz">prcat — Payloads — Suborbital (172 rows)</option><option value="/data/gcat/tsv/cat/psatcat.tsv.gz">psatcat — Payloads — Standard (27,942 rows)</option><option value="/data/gcat/tsv/cat/psatcat100k.tsv.gz">psatcat100k — Payloads — Extended (1,523 rows)</option><option value="/data/gcat/tsv/cat/ptmpcat.tsv.gz">ptmpcat — Payloads — Temporary (22 rows)</option><option value="/data/gcat/tsv/cat/rcat.tsv.gz">rcat — Suborbital / Rockets catalog (87,129 rows)</option><option value="/data/gcat/tsv/cat/satcat.tsv.gz">satcat — Standard catalog (70,001 rows)</option><option value="/data/gcat/tsv/cat/satcat070k.tsv.gz">satcat070k — Analyst 70000 (600 rows)</option><option value="/data/gcat/tsv/cat/satcat100k.tsv.gz">satcat100k — Extended catalog (100k) (1,743 rows)</option><option value="/data/gcat/tsv/cat/satcat270k.tsv.gz">satcat270k — Analyst 270000 (479 rows)</option><option value="/data/gcat/tsv/cat/satcat700M.tsv.gz">satcat700M — Analyst 700M (1,839 rows)</option><option value="/data/gcat/tsv/cat/tmpcat.tsv.gz">tmpcat — Temporary catalog (53 rows)</option><option value="/data/gcat/tsv/cat/usatcat.tsv.gz">usatcat — Unicode satellite names (7,872 rows)</option><option value="/data/gcat/tsv/cat/vimcat.tsv.gz">vimcat — ISON VIMPEL catalog (19,516 rows)</option><option value="/data/gcat/tsv/derived/active.tsv.gz">active — Active catalog (derived) (17,493 rows)</option><option value="/data/gcat/tsv/derived/currentcat.tsv.gz">currentcat — Current catalog (derived) (84,166 rows)</option><option value="/data/gcat/tsv/derived/geotab.tsv.gz">geotab — Geosync catalog (derived) (1,971 rows)</option><option value="/data/gcat/tsv/derived/launchlog.tsv.gz">launchlog — Orbital Launch Log (derived) (32,515 rows)</option><option value="/data/gcat/tsv/launch/launch.tsv.gz">launch — Launch list (76,078 rows)</option><option value="/data/gcat/tsv/tables/lp.tsv.gz">lp — Launch points (2,811 rows)</option><option value="/data/gcat/tsv/tables/orgs.tsv.gz">orgs — Organizations (4,156 rows)</option><option value="/data/gcat/tsv/tables/platforms.tsv.gz">platforms — Launch platforms (386 rows)</option><option value="/data/gcat/tsv/tables/sites.tsv.gz">sites — Launch sites (717 rows)</option><option value="/data/gcat/tsv/worlds/spin.tsv.gz">spin — Worlds spin data (75 rows)</option><option value="/data/gcat/tsv/worlds/worlds.tsv.gz">worlds — Worlds in the Solar System (293 rows)</option></select></label>
<button id="gcat-load" type="button">Load catalog</button>
<p id="gcat-status">Choose a catalog and load it. Large catalogs (satcat, lcat, rcat, currentcat, launch) take a few seconds.</p>
<label>Search <input id="gcat-q" type="search" placeholder="e.g. Sputnik, ISS, Starlink, 1957-001" style="width:100%;max-width:480px;padding:.5em"></label>
<div style="overflow-x:auto;max-width:100%"><table id="gcat-table"></table></div>
<button id="gcat-prev" type="button">Previous 100</button> <span id="gcat-page"></span> <button id="gcat-next" type="button">Next 100</button>
</div>
<script>
(function(){
let rows=[],head=[],filtered=[],page=0;
const $=id=>document.getElementById(id);
async function load(){
 $('gcat-status').textContent='Loading…';
 try{
  const r=await fetch($('gcat-cat').value); if(!r.ok) throw new Error(r.status);
  const ds=new DecompressionStream('gzip');
  const text=await new Response(r.body.pipeThrough(ds)).text();
  const lines=text.split('\n').filter(l=>l.trim()&&!l.startsWith('# Updated'));
  head=(lines[0]||'').replace(/^#/,'').split('\t');
  rows=lines.slice(1).map(l=>l.split('\t'));
  filtered=rows; page=0; render();
  $('gcat-status').textContent=rows.length.toLocaleString()+' rows loaded. Search to filter.';
 }catch(e){$('gcat-status').textContent='Load failed: '+e.message+' — download the TSV below instead.';}
}
function render(){
 const slice=filtered.slice(page*100,page*100+100);
 let h='<thead><tr>'+head.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>';
 for(const r of slice) h+='<tr>'+head.map((_,i)=>'<td>'+String(r[i]||'').replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</td>').join('')+'</tr>';
 $('gcat-table').innerHTML=h+'</tbody>';
 $('gcat-page').textContent=filtered.length?('Rows '+(page*100+1)+'–'+Math.min(filtered.length,page*100+100)+' of '+filtered.length.toLocaleString()):'No matches';
}
$('gcat-load').onclick=load;
$('gcat-q').oninput=e=>{const q=e.target.value.toLowerCase();filtered=q?rows.filter(r=>r.join(' ').toLowerCase().includes(q)):rows;page=0;render();};
$('gcat-prev').onclick=()=>{if(page>0){page--;render();}};
$('gcat-next').onclick=()=>{if((page+1)*100<filtered.length){page++;render();}};
})();
</script>

## All catalogs — raw TSV downloads

| Catalog | File | Rows | Size | Download |
|---|---|---:|---:|---|
| Auxiliary catalog | `auxcat.tsv` | 12,102 | 3.44 MB | [TSV](/data/gcat/tsv/cat/auxcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/auxcat.tsv.gz) |
| Complementary catalog | `csocat.tsv` | 820 | 0.20 MB | [TSV](/data/gcat/tsv/cat/csocat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/csocat.tsv.gz) |
| Deep-space catalog | `deepcat.tsv` | 1,246 | 0.35 MB | [TSV](/data/gcat/tsv/cat/deepcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/deepcat.tsv.gz) |
| Deep-space cross-index | `deepindex.tsv` | 1,245 | 0.02 MB | [TSV](/data/gcat/tsv/cat/deepindex.tsv) · [TSV.GZ](/data/gcat/tsv/cat/deepindex.tsv.gz) |
| Event catalog | `ecat.tsv` | 7,529 | 2.20 MB | [TSV](/data/gcat/tsv/cat/ecat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/ecat.tsv.gz) |
| Failed-to-orbit catalog | `ftocat.tsv` | 1,847 | 0.52 MB | [TSV](/data/gcat/tsv/cat/ftocat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/ftocat.tsv.gz) |
| Heliocentric Register | `hcocat.tsv` | 1,001 | 0.27 MB | [TSV](/data/gcat/tsv/cat/hcocat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/hcocat.tsv.gz) |
| Lunar & Planetary landings | `landercat.tsv` | 471 | 0.07 MB | [TSV](/data/gcat/tsv/cat/landercat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/landercat.tsv.gz) |
| Endoatmospheric / Low catalog | `lcat.tsv` | 81,777 | 20.32 MB | [TSV](/data/gcat/tsv/cat/lcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/lcat.tsv.gz) |
| Lunar & Planetary Register | `lprcat.tsv` | 2,682 | 0.75 MB | [TSV](/data/gcat/tsv/cat/lprcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/lprcat.tsv.gz) |
| Payloads — Auxiliary | `pauxcat.tsv` | 2,571 | 0.42 MB | [TSV](/data/gcat/tsv/cat/pauxcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/pauxcat.tsv.gz) |
| Payloads — Deep | `pdeepcat.tsv` | 13 | 0.00 MB | [TSV](/data/gcat/tsv/cat/pdeepcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/pdeepcat.tsv.gz) |
| Payloads — Failed to orbit | `pftocat.tsv` | 944 | 0.15 MB | [TSV](/data/gcat/tsv/cat/pftocat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/pftocat.tsv.gz) |
| Payloads — Low | `plcat.tsv` | 64 | 0.01 MB | [TSV](/data/gcat/tsv/cat/plcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/plcat.tsv.gz) |
| Payloads — Suborbital | `prcat.tsv` | 172 | 0.03 MB | [TSV](/data/gcat/tsv/cat/prcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/prcat.tsv.gz) |
| Payloads — Standard | `psatcat.tsv` | 27,942 | 5.24 MB | [TSV](/data/gcat/tsv/cat/psatcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/psatcat.tsv.gz) |
| Payloads — Extended | `psatcat100k.tsv` | 1,523 | 0.22 MB | [TSV](/data/gcat/tsv/cat/psatcat100k.tsv) · [TSV.GZ](/data/gcat/tsv/cat/psatcat100k.tsv.gz) |
| Payloads — Temporary | `ptmpcat.tsv` | 22 | 0.00 MB | [TSV](/data/gcat/tsv/cat/ptmpcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/ptmpcat.tsv.gz) |
| Suborbital / Rockets catalog | `rcat.tsv` | 87,129 | 22.20 MB | [TSV](/data/gcat/tsv/cat/rcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/rcat.tsv.gz) |
| Standard catalog | `satcat.tsv` | 70,001 | 19.30 MB | [TSV](/data/gcat/tsv/cat/satcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/satcat.tsv.gz) |
| Analyst 70000 | `satcat070k.tsv` | 600 | 0.14 MB | [TSV](/data/gcat/tsv/cat/satcat070k.tsv) · [TSV.GZ](/data/gcat/tsv/cat/satcat070k.tsv.gz) |
| Extended catalog (100k) | `satcat100k.tsv` | 1,743 | 0.50 MB | [TSV](/data/gcat/tsv/cat/satcat100k.tsv) · [TSV.GZ](/data/gcat/tsv/cat/satcat100k.tsv.gz) |
| Analyst 270000 | `satcat270k.tsv` | 479 | 0.10 MB | [TSV](/data/gcat/tsv/cat/satcat270k.tsv) · [TSV.GZ](/data/gcat/tsv/cat/satcat270k.tsv.gz) |
| Analyst 700M | `satcat700M.tsv` | 1,839 | 0.52 MB | [TSV](/data/gcat/tsv/cat/satcat700M.tsv) · [TSV.GZ](/data/gcat/tsv/cat/satcat700M.tsv.gz) |
| Temporary catalog | `tmpcat.tsv` | 53 | 0.01 MB | [TSV](/data/gcat/tsv/cat/tmpcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/tmpcat.tsv.gz) |
| Unicode satellite names | `usatcat.tsv` | 7,872 | 0.25 MB | [TSV](/data/gcat/tsv/cat/usatcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/usatcat.tsv.gz) |
| ISON VIMPEL catalog | `vimcat.tsv` | 19,516 | 4.34 MB | [TSV](/data/gcat/tsv/cat/vimcat.tsv) · [TSV.GZ](/data/gcat/tsv/cat/vimcat.tsv.gz) |
| Active catalog (derived) | `active.tsv` | 17,493 | 2.65 MB | [TSV](/data/gcat/tsv/derived/active.tsv) · [TSV.GZ](/data/gcat/tsv/derived/active.tsv.gz) |
| Current catalog (derived) | `currentcat.tsv` | 84,166 | 14.53 MB | [TSV](/data/gcat/tsv/derived/currentcat.tsv) · [TSV.GZ](/data/gcat/tsv/derived/currentcat.tsv.gz) |
| Geosync catalog (derived) | `geotab.tsv` | 1,971 | 0.32 MB | [TSV](/data/gcat/tsv/derived/geotab.tsv) · [TSV.GZ](/data/gcat/tsv/derived/geotab.tsv.gz) |
| Orbital Launch Log (derived) | `launchlog.tsv` | 32,515 | 5.36 MB | [TSV](/data/gcat/tsv/derived/launchlog.tsv) · [TSV.GZ](/data/gcat/tsv/derived/launchlog.tsv.gz) |
| Launch list | `launch.tsv` | 76,078 | 13.83 MB | [TSV](/data/gcat/tsv/launch/launch.tsv) · [TSV.GZ](/data/gcat/tsv/launch/launch.tsv.gz) |
| Launch points | `lp.tsv` | 2,811 | 0.37 MB | [TSV](/data/gcat/tsv/tables/lp.tsv) · [TSV.GZ](/data/gcat/tsv/tables/lp.tsv.gz) |
| Organizations | `orgs.tsv` | 4,156 | 0.71 MB | [TSV](/data/gcat/tsv/tables/orgs.tsv) · [TSV.GZ](/data/gcat/tsv/tables/orgs.tsv.gz) |
| Launch platforms | `platforms.tsv` | 386 | 0.05 MB | [TSV](/data/gcat/tsv/tables/platforms.tsv) · [TSV.GZ](/data/gcat/tsv/tables/platforms.tsv.gz) |
| Launch sites | `sites.tsv` | 717 | 0.13 MB | [TSV](/data/gcat/tsv/tables/sites.tsv) · [TSV.GZ](/data/gcat/tsv/tables/sites.tsv.gz) |
| Worlds spin data | `spin.tsv` | 75 | 0.01 MB | [TSV](/data/gcat/tsv/worlds/spin.tsv) · [TSV.GZ](/data/gcat/tsv/worlds/spin.tsv.gz) |
| Worlds in the Solar System | `worlds.tsv` | 293 | 0.04 MB | [TSV](/data/gcat/tsv/worlds/worlds.tsv) · [TSV.GZ](/data/gcat/tsv/worlds/worlds.tsv.gz) |

## Catalog PDFs

- [GCAT catalogs, left pages (PDF)](/data/gcat/pdf/cats.p1.pdf)
- [GCAT catalogs, right pages (PDF)](/data/gcat/pdf/cats.p2.pdf)
- [GCAT documentation (PDF, 183 MB — at source)](https://planet4589.org/space/gcat/pdf/doc.pdf)

**Repository sections:** [Overview](/space-objects-data-repository/) · [Database & Search](/space-objects-data-repository/database/) · [Report & Documentation](/space-objects-data-repository/report/) · [Catalogs](/space-objects-data-repository/catalogs/) · [Access & Licence](/space-objects-data-repository/access/)

*Data credit: data from GCAT (J. McDowell, planet4589.org/space/gcat), Creative Commons CC-BY 4.0. Full citation: McDowell, Jonathan C., 2020. General Catalog of Artificial Space Objects, https://planet4589.org/space/gcat — replicated Dec 20, 2026, GCAT Release 1.8.9, data update 2026 Dec 19.*
