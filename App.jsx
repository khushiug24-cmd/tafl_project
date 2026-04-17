import { useState, useEffect, useRef, useCallback } from "react";

/* ══════════════════════════════════════════════════════════════════
   GLOBAL STYLES
══════════════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:    #07070e;
  --bg2:   #0c0c1a;
  --bg3:   #111120;
  --sur:   #191930;
  --sur2:  #21213c;
  --bdr:   rgba(140,130,255,.1);
  --bdr2:  rgba(140,130,255,.2);
  --p:     #8b7fff;
  --pd:    #5e4ecc;
  --pl:    rgba(139,127,255,.13);
  --a:     #00ddb8;
  --ad:    #00a98d;
  --al:    rgba(0,221,184,.12);
  --y:     #f0c040;
  --yd:    #b88a10;
  --yl:    rgba(240,192,64,.12);
  --r:     #ff5070;
  --rl:    rgba(255,80,112,.12);
  --g:     #36d97a;
  --gl:    rgba(54,217,122,.12);
  --or:    #ff8c42;
  --orl:   rgba(255,140,66,.12);
  --t:     #e6e6f6;
  --t2:    #8888b0;
  --t3:    #484868;
  --mono:  'JetBrains Mono', monospace;
  --sans:  'Syne', sans-serif;
  --rs:    6px;
  --rm:    11px;
  --rl2:   16px;
}

html, body, #root { height: 100%; }
body {
  font-family: var(--sans);
  background: var(--bg);
  color: var(--t);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-thumb { background: rgba(139,127,255,.3); border-radius: 4px; }

/* ── NAV ─────────────────────────────────────────────────────── */
.nav {
  position: sticky; top: 0; z-index: 300;
  background: rgba(7,7,14,.94);
  backdrop-filter: blur(28px);
  border-bottom: 1px solid var(--bdr);
  padding: 0 28px;
  display: flex; align-items: center; justify-content: space-between;
  height: 58px;
  animation: navIn .45s ease both;
}
@keyframes navIn { from { opacity:0; transform:translateY(-14px); } to { opacity:1; transform:none; } }

.nav-brand { display: flex; align-items: center; gap: 12px; }
.nav-logo {
  width: 34px; height: 34px; border-radius: 9px;
  background: linear-gradient(135deg, var(--p) 0%, var(--a) 100%);
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 800; color: #fff;
  box-shadow: 0 0 18px rgba(139,127,255,.4);
}
.nav-name { font-size: 15px; font-weight: 700; letter-spacing: -.01em; }
.nav-sub  { font-size: 10px; color: var(--t3); display: block; margin-top: 1px; }
.nav-tabs { display: flex; gap: 3px; }
.nav-tab  {
  padding: 6px 14px; border-radius: var(--rs);
  font-size: 13px; font-weight: 500;
  cursor: pointer; border: none; background: transparent;
  color: var(--t3); transition: all .17s;
}
.nav-tab:hover  { color: var(--t); background: var(--sur); }
.nav-tab.active { color: var(--p); background: var(--pl); }

/* ── HERO ────────────────────────────────────────────────────── */
.hero { padding: 26px 28px 16px; border-bottom: 1px solid var(--bdr); animation: heroIn .45s ease both .08s; }
@keyframes heroIn { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:none; } }
.hero-h1 {
  font-size: 27px; font-weight: 800; letter-spacing: -.03em;
  background: linear-gradient(90deg, var(--t) 0%, var(--p) 52%, var(--a) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text; margin-bottom: 7px;
}
.hero-p { font-size: 13px; color: var(--t2); max-width: 560px; line-height: 1.75; }
.badges { display: flex; gap: 7px; margin-top: 11px; flex-wrap: wrap; }
.badge {
  padding: 3px 10px; border-radius: 20px;
  font-size: 10px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase;
}
.bp { background: var(--pl); color: var(--p); border: 1px solid rgba(139,127,255,.24); }
.ba { background: var(--al); color: var(--a); border: 1px solid rgba(0,221,184,.2); }
.by { background: var(--yl); color: var(--y); border: 1px solid rgba(240,192,64,.2); }
.bg { background: var(--gl); color: var(--g); border: 1px solid rgba(54,217,122,.18); }

/* ── LAYOUT ──────────────────────────────────────────────────── */
.layout {
  display: grid;
  grid-template-columns: 316px 1fr;
  min-height: calc(100vh - 58px - 48px);
}
@media (max-width: 860px) { .layout { grid-template-columns: 1fr; } }

/* ── SIDEBAR ─────────────────────────────────────────────────── */
.sidebar { border-right: 1px solid var(--bdr); padding: 18px; overflow-y: auto; animation: sideIn .45s ease both .15s; }
@keyframes sideIn { from { opacity:0; transform:translateX(-12px); } to { opacity:1; transform:none; } }
.sec-lbl {
  font-size: 9px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase;
  color: var(--t3); margin-bottom: 9px; margin-top: 18px;
}
.sec-lbl:first-child { margin-top: 0; }
.icard {
  background: var(--sur); border: 1px solid var(--bdr);
  border-radius: var(--rl2); padding: 14px; margin-bottom: 11px;
  transition: border-color .2s;
}
.icard:focus-within { border-color: var(--bdr2); }
.ctitle { font-size: 10px; font-weight: 700; color: var(--t3); margin-bottom: 10px; letter-spacing: .08em; text-transform: uppercase; }
label { font-size: 12px; color: var(--t3); display: block; margin-bottom: 4px; margin-top: 10px; }
label:first-of-type { margin-top: 0; }
input, textarea {
  width: 100%; padding: 8px 10px;
  background: var(--bg3); border: 1px solid var(--bdr);
  border-radius: var(--rs); font-size: 13px; font-family: var(--mono);
  color: var(--t); outline: none; transition: border-color .14s, box-shadow .14s;
}
input:focus, textarea:focus { border-color: var(--p); box-shadow: 0 0 0 3px rgba(139,127,255,.11); }
input.err { border-color: var(--r) !important; box-shadow: 0 0 0 3px var(--rl) !important; }
textarea { resize: vertical; min-height: 106px; line-height: 1.75; font-size: 12px; }
.helper { font-size: 11px; color: var(--t3); margin-top: 4px; line-height: 1.6; }
.emsg {
  display: flex; align-items: flex-start; gap: 5px;
  font-size: 11px; color: var(--r); margin-top: 5px;
  background: var(--rl); padding: 6px 9px; border-radius: var(--rs);
  animation: errIn .18s ease; white-space: pre-wrap;
}
@keyframes errIn { from { opacity:0; transform:translateY(-3px); } to { opacity:1; transform:none; } }

/* ── BUTTONS ─────────────────────────────────────────────────── */
.btn {
  width: 100%; padding: 10px; border: none; border-radius: var(--rm);
  font-family: var(--sans); font-size: 13px; font-weight: 600;
  letter-spacing: .04em; cursor: pointer; transition: all .17s; margin-top: 6px;
}
.btn-p {
  background: linear-gradient(135deg, var(--p) 0%, var(--pd) 100%);
  color: #fff; box-shadow: 0 4px 16px rgba(139,127,255,.3);
}
.btn-p:hover { transform: translateY(-1px); box-shadow: 0 6px 22px rgba(139,127,255,.46); }
.btn-p:active { transform: scale(.98); }
.btn-g { background: var(--sur); color: var(--t2); border: 1px solid var(--bdr); }
.btn-g:hover { background: var(--sur2); color: var(--t); }
.exbtn {
  width: 100%; padding: 8px 10px; background: var(--bg3);
  border: 1px solid var(--bdr); border-radius: var(--rs);
  font-size: 12px; font-family: var(--sans); color: var(--t2);
  cursor: pointer; text-align: left; transition: all .14s; margin-bottom: 5px;
  display: flex; align-items: center; gap: 7px;
}
.exbtn:hover { border-color: var(--p); color: var(--p); background: var(--pl); }

/* ── RIGHT PANEL ─────────────────────────────────────────────── */
.rpanel { display: flex; flex-direction: column; animation: rightIn .45s ease both .2s; overflow: hidden; }
@keyframes rightIn { from { opacity:0; transform:translateX(12px); } to { opacity:1; transform:none; } }
.tabbar { display: flex; border-bottom: 1px solid var(--bdr); padding: 0 20px; background: var(--bg2); overflow-x: auto; }
.tab {
  padding: 12px 15px; font-size: 12px; font-weight: 500;
  cursor: pointer; border-bottom: 2px solid transparent;
  transition: all .17s; color: var(--t3); white-space: nowrap;
}
.tab:hover { color: var(--t); }
.tab.active { color: var(--p); border-bottom-color: var(--p); }
.tcontent { padding: 20px; flex: 1; overflow-y: auto; }
.tpane { display: none; }
.tpane.active { display: block; animation: paneIn .24s ease; }
@keyframes paneIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }

/* ── EMPTY ───────────────────────────────────────────────────── */
.empty { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 320px; color: var(--t3); }
.eicon { width: 58px; height: 58px; border-radius: 50%; background: var(--sur); border: 1px solid var(--bdr); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; font-size: 22px; }
.empty h3 { font-size: 15px; font-weight: 600; color: var(--t2); margin-bottom: 6px; }
.empty p  { font-size: 13px; text-align: center; max-width: 260px; line-height: 1.7; }

/* ── PILLS ───────────────────────────────────────────────────── */
.pill { display: inline-flex; align-items: center; gap: 2px; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 600; font-family: var(--mono); margin: 2px; }
.pp  { background: var(--pl); color: var(--p);  border: 1px solid rgba(139,127,255,.2); }
.pa  { background: var(--al); color: var(--a);  border: 1px solid rgba(0,221,184,.18); }
.py  { background: var(--yl); color: var(--y);  border: 1px solid rgba(240,192,64,.18); }
.pg  { background: var(--sur); color: var(--t2); border: 1px solid var(--bdr); }
.pgr { background: var(--gl); color: var(--g);  border: 1px solid rgba(54,217,122,.18); }
.pr  { background: var(--rl); color: var(--r);  border: 1px solid rgba(255,80,112,.18); }

/* ── TABLES ──────────────────────────────────────────────────── */
.twrap { overflow-x: auto; border-radius: var(--rm); border: 1px solid var(--bdr); margin-bottom: 14px; }
table { border-collapse: collapse; width: 100%; font-size: 12px; font-family: var(--mono); }
th {
  background: var(--sur2); padding: 9px 12px; text-align: left;
  border: 1px solid var(--bdr); font-size: 10px; font-weight: 700;
  letter-spacing: .07em; color: var(--t2); text-transform: uppercase; white-space: nowrap;
}
td { padding: 8px 12px; border: 1px solid var(--bdr); color: var(--t2); background: var(--bg3); vertical-align: middle; }
tr:hover td { background: var(--sur); }
/* State type colors */
td.cs  { color: var(--y);  font-weight: 700; }   /* start */
td.ca  { color: var(--a);  font-weight: 700; }   /* accept */
td.cb  { color: var(--p);  font-weight: 700; }   /* both */
td.cd  { color: var(--t3); font-style: italic; } /* dead ∅ */
/* Transition cells — cyan on dark bg, clearly readable */
td.ct  { color: var(--a);  font-weight: 600; }
td.ct.self  { color: var(--y) !important; }
td.ct.newst { color: var(--g) !important; font-weight: 700; }
td.ct.deadc { color: var(--t3) !important; font-weight: 400; font-style: italic; }
/* Active row in animator */
.row-hi td   { background: rgba(139,127,255,.1) !important; }
.row-hi td.ct { color: var(--a) !important; }
/* Active cell in string sim */
td.cact { background: rgba(139,127,255,.16) !important; color: var(--p) !important; font-weight: 700; }

/* ── CANVAS ──────────────────────────────────────────────────── */
.cwrap { position: relative; border: 1px solid var(--bdr); border-radius: var(--rl2); background: var(--bg3); overflow: hidden; margin-bottom: 14px; }
canvas { display: block; width: 100%; }
.ctag { position: absolute; top: 10px; left: 12px; font-size: 10px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--t3); background: var(--sur); padding: 3px 8px; border-radius: 10px; border: 1px solid var(--bdr); }

/* ── DFA STEP ANIMATOR ───────────────────────────────────────── */
.animshell { border: 1px solid var(--bdr); border-radius: var(--rl2); overflow: hidden; margin-bottom: 18px; }
.animhdr {
  background: var(--sur); padding: 12px 18px;
  border-bottom: 1px solid var(--bdr);
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;
}
.animtitle { font-size: 13px; font-weight: 700; display: flex; align-items: center; gap: 10px; }
.animbadge { font-size: 9px; padding: 2px 8px; border-radius: 10px; background: var(--al); color: var(--a); border: 1px solid rgba(0,221,184,.2); font-weight: 700; text-transform: uppercase; letter-spacing: .07em; }
.animctrls { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.cbtn { padding: 5px 11px; border: 1px solid var(--bdr); border-radius: var(--rs); background: var(--bg3); color: var(--t2); font-size: 12px; cursor: pointer; transition: all .14s; font-family: var(--sans); font-weight: 500; }
.cbtn:hover:not(:disabled) { background: var(--sur); color: var(--t); }
.cbtn:disabled { opacity: .27; cursor: not-allowed; }
.cbtn.on { background: var(--pl); border-color: var(--p); color: var(--p); }
.stepctr { font-size: 12px; color: var(--t3); padding: 0 3px; white-space: nowrap; }
.spdrow { display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--t3); }
.spdrow input[type=range] { width: 74px; accent-color: var(--p); }
.pbar { height: 3px; background: var(--sur2); }
.pfill { height: 100%; background: linear-gradient(90deg, var(--p), var(--a)); transition: width .38s ease; }
.animbd { padding: 16px; }

/* Step narrative card */
.scard { border: 1px solid var(--bdr); border-radius: var(--rm); overflow: hidden; animation: cardpop .36s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes cardpop { from { opacity:0; scale:.95; transform:translateY(6px); } to { opacity:1; scale:1; transform:none; } }
.scardhd {
  background: var(--sur); padding: 10px 14px;
  display: flex; align-items: center; gap: 10px;
  border-bottom: 1px solid var(--bdr);
}
.sbadge { width: 24px; height: 24px; border-radius: 50%; background: var(--pl); border: 1px solid rgba(139,127,255,.28); color: var(--p); font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.scardtitle { font-size: 13px; font-weight: 700; flex: 1; }
.scardbody { padding: 12px 14px; background: var(--bg3); font-size: 12px; line-height: 1.9; }
.drow { display: flex; align-items: center; gap: 6px; padding: 5px 0; border-bottom: 1px solid var(--bdr); flex-wrap: wrap; }
.drow:last-child { border: none; }
.symlbl { background: var(--yl); color: #5a3a00; font-family: var(--mono); font-size: 12px; font-weight: 700; padding: 2px 8px; border-radius: 7px; }
.arrlbl { color: var(--t3); font-size: 12px; padding: 0 2px; }
.nbadge { font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: .07em; background: var(--gl); color: #0a4020; padding: 2px 6px; border-radius: 7px; margin-left: 3px; }

/* ── STRING SIMULATOR ────────────────────────────────────────── */
.simbox { background: var(--sur); border: 1px solid var(--bdr); border-radius: var(--rl2); padding: 17px; margin-bottom: 14px; }
.simtitle { font-size: 13px; font-weight: 700; margin-bottom: 13px; display: flex; align-items: center; gap: 8px; }
.simbadge { font-size: 9px; padding: 2px 8px; border-radius: 10px; background: var(--al); color: var(--a); border: 1px solid rgba(0,221,184,.2); font-weight: 700; text-transform: uppercase; letter-spacing: .07em; }
.simrow { display: flex; gap: 8px; margin-bottom: 14px; }
.simrow input { flex: 1; font-size: 14px; letter-spacing: .06em; }
.simrun { padding: 8px 15px; border: none; border-radius: var(--rs); background: linear-gradient(135deg, var(--a) 0%, var(--ad) 100%); color: #002820; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; transition: all .14s; font-family: var(--sans); }
.simrun:hover { transform: translateY(-1px); box-shadow: 0 4px 14px rgba(0,221,184,.38); }
.strstrip { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; min-height: 44px; }
.sc {
  width: 38px; height: 38px; border-radius: var(--rs);
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; font-weight: 700; font-family: var(--mono);
  border: 2px solid var(--bdr); background: var(--bg3); color: var(--t2);
  transition: all .33s cubic-bezier(.34,1.56,.64,1);
  position: relative; flex-shrink: 0;
}
.sc.cur  { border-color: var(--p); background: var(--pl); color: var(--p); transform: scale(1.17) translateY(-4px); box-shadow: 0 5px 18px rgba(139,127,255,.43); }
.sc.done { border-color: rgba(0,221,184,.4); background: var(--al); color: var(--a); }
.sc.fut  { opacity: .38; }
.curlbl  { position: absolute; bottom: -18px; left: 50%; transform: translateX(-50%); font-size: 9px; color: var(--p); white-space: nowrap; font-family: var(--sans); }
.simnav { display: flex; gap: 6px; margin: 12px 0 10px; flex-wrap: wrap; align-items: center; }
.snbtn { padding: 6px 12px; border: 1px solid var(--bdr); border-radius: var(--rs); background: var(--sur); color: var(--t2); font-size: 12px; cursor: pointer; transition: all .13s; font-family: var(--sans); }
.snbtn:hover:not(:disabled) { background: var(--sur2); color: var(--t); }
.snbtn:disabled { opacity: .28; cursor: not-allowed; }
.simctr { font-size: 12px; color: var(--t3); padding: 0 4px; }
.simres { margin-top: 12px; padding: 12px 16px; border-radius: var(--rm); font-size: 14px; font-weight: 700; text-align: center; animation: respop .38s cubic-bezier(.34,1.56,.64,1); }
@keyframes respop { from { opacity:0; transform:scale(.88); } to { opacity:1; transform:scale(1); } }
.simres.acc { background: var(--gl); color: #0a3018; border: 1px solid rgba(54,217,122,.28); }
.simres.rej { background: var(--rl); color: #3a0010; border: 1px solid rgba(255,80,112,.28); }

/* ── MISC ────────────────────────────────────────────────────── */
.infobox { background: var(--pl); border: 1px solid rgba(139,127,255,.2); border-radius: var(--rm); padding: 12px 14px; font-size: 12px; color: #bdb8ff; line-height: 1.75; margin-bottom: 14px; }
.notice  { background: var(--al); border: 1px solid rgba(0,221,184,.2); border-radius: var(--rm); padding: 10px 13px; font-size: 12px; color: var(--a); margin-top: 11px; line-height: 1.65; display: flex; gap: 7px; align-items: flex-start; }
.legend  { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 11px; }
.legin   { display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--t3); }
.legdot  { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.secdiv  { font-size: 10px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--t3); margin: 16px 0 9px; padding-bottom: 5px; border-bottom: 1px solid var(--bdr); }
.mapgrid { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.mappill { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 18px; font-size: 11px; font-family: var(--mono); background: var(--sur); border: 1px solid var(--bdr); color: var(--t2); }
.mappill.acc { border-color: rgba(0,221,184,.24); background: var(--al); color: var(--a); }
.guidec { background: var(--sur); border: 1px solid var(--bdr); border-radius: var(--rl2); padding: 18px 20px; margin-bottom: 12px; }
.guidec h3 { font-size: 13px; font-weight: 700; margin-bottom: 10px; color: var(--t); }
.guidec ol, .guidec ul { font-size: 12px; color: var(--t2); padding-left: 1.3rem; line-height: 2.1; }
footer { background: var(--bg2); border-top: 1px solid var(--bdr); padding: 12px 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 7px; }
.ftxt   { font-size: 11px; color: var(--t3); }
.flinks { display: flex; gap: 13px; }
.flinks span { font-size: 11px; color: var(--t3); cursor: pointer; transition: color .14s; }
.flinks span:hover { color: var(--p); }
.colorkey { display:flex; gap:14px; flex-wrap:wrap; margin-top:6px; }
.ck { font-size:10px; display:flex; align-items:center; gap:4px; }

/* ── TRANSITION TABLES TAB ───────────────────────────────────── */
.ttab-wrap {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}
@media (max-width: 900px) { .ttab-wrap { grid-template-columns: 1fr; } }

.ttab-card {
  border: 1px solid var(--bdr);
  border-radius: var(--rl2);
  overflow: hidden;
  animation: paneIn .3s ease both;
}
.ttab-card-hd {
  padding: 11px 16px;
  display: flex; align-items: center; justify-content: space-between;
  border-bottom: 1px solid var(--bdr);
}
.ttab-card-hd.nfa-hd { background: linear-gradient(90deg, rgba(139,127,255,.18) 0%, rgba(139,127,255,.06) 100%); }
.ttab-card-hd.dfa-hd { background: linear-gradient(90deg, rgba(0,221,184,.15) 0%, rgba(0,221,184,.05) 100%); }
.ttab-card-title {
  font-size: 13px; font-weight: 700;
  display: flex; align-items: center; gap: 9px;
}
.ttab-badge {
  font-size: 9px; padding: 2px 7px; border-radius: 9px;
  font-weight: 700; text-transform: uppercase; letter-spacing: .07em;
}
.ttab-badge.nfa { background: var(--pl); color: var(--p); border: 1px solid rgba(139,127,255,.22); }
.ttab-badge.dfa { background: var(--al); color: var(--a); border: 1px solid rgba(0,221,184,.2); }
.ttab-card-body { padding: 14px; background: var(--bg); }

/* NFA table cells */
td.nfa-cell-set {
  color: var(--p); font-weight: 600;
  font-family: var(--mono);
}
td.nfa-cell-empty { color: var(--t3); font-style: italic; }
td.nfa-cell-multi {
  color: var(--or); font-weight: 700;
  font-family: var(--mono);
}
/* DFA table cells */
td.dfa-cell { color: var(--a); font-weight: 600; font-family: var(--mono); }
td.dfa-cell.self { color: var(--y) !important; }
td.dfa-cell.dead { color: var(--t3) !important; font-style: italic; }
td.dfa-cell.accept-state { color: var(--g) !important; font-weight: 700; }

/* State legend chips */
.state-chip {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 2px 8px; border-radius: 9px; font-size: 11px;
  font-family: var(--mono); font-weight: 600; white-space: nowrap;
}
.chip-start  { background: var(--yl); color: #4a3000; border: 1px solid rgba(240,192,64,.3); }
.chip-accept { background: var(--al); color: #003328; border: 1px solid rgba(0,221,184,.28); }
.chip-both   { background: var(--pl); color: #1a1060; border: 1px solid rgba(139,127,255,.28); }
.chip-dead   { background: var(--sur2); color: var(--t3); border: 1px solid var(--bdr); }
.chip-normal { background: var(--sur); color: var(--t2); border: 1px solid var(--bdr); }

/* Summary row below tables */
.table-summary {
  display: flex; align-items: center; flex-wrap: wrap; gap: 8px;
  margin-top: 10px; font-size: 11px; color: var(--t3);
}

/* Comparison arrow */
.compare-arrow {
  display: flex; align-items: center; justify-content: center;
  padding: 14px 0;
  font-size: 22px; color: var(--t3); letter-spacing: 4px;
  grid-column: 1 / -1;
}
/* Highlight epsilon column header */
th.eps-col { color: var(--or) !important; }
`;

/* ══════════════════════════════════════════════════════════════
   AUTOMATA ENGINE
══════════════════════════════════════════════════════════════ */
function epsClosure(states, nfa) {
  const c = new Set(states), stk = [...states];
  while (stk.length) {
    const q = stk.pop();
    for (const t of ((nfa.transitions[q] || {})["ε"] || []))
      if (!c.has(t)) { c.add(t); stk.push(t); }
  }
  return [...c].sort();
}

function moveSet(states, sym, nfa) {
  const r = new Set();
  for (const q of states)
    for (const t of ((nfa.transitions[q] || {})[sym] || [])) r.add(t);
  return [...r].sort();
}

// DFA state label = sorted NFA states concatenated: {q0,q1} → "q0q1"
function stateLabel(arr) {
  if (!arr || !arr.length) return "∅";
  return [...arr].sort().join("");
}

function subsetConstruction(nfa) {
  const hasEps = Object.values(nfa.transitions).some(t => t["ε"] && t["ε"].length);
  const dfaStates = {}, dfaTrans = {}, queue = [], steps = [];

  const initSet = epsClosure([nfa.start], nfa);
  const initLbl = stateLabel(initSet);
  dfaStates[initLbl] = { nfaStates: initSet, label: initLbl, isAccept: initSet.some(s => nfa.accept.has(s)) };
  queue.push(initLbl);
  steps.push({ type: "init", set: initSet, label: initLbl, hasEps });

  const processed = new Set();
  while (queue.length) {
    const cur = queue.shift();
    if (processed.has(cur)) continue;
    processed.add(cur);
    const curSet = dfaStates[cur].nfaStates;
    dfaTrans[cur] = {};
    const stepTrans = [];

    for (const sym of nfa.alpha) {
      const moved = moveSet(curSet, sym, nfa);
      const closed = hasEps ? epsClosure(moved, nfa) : moved;
      const newLbl = stateLabel(closed);
      dfaTrans[cur][sym] = newLbl;

      if (closed.length && !dfaStates[newLbl]) {
        dfaStates[newLbl] = { nfaStates: closed, label: newLbl, isAccept: closed.some(s => nfa.accept.has(s)) };
        queue.push(newLbl);
      } else if (!closed.length) {
        if (!dfaStates["∅"]) dfaStates["∅"] = { nfaStates: [], label: "∅", isAccept: false };
      }
      stepTrans.push({
        sym, moved, closed, newLbl,
        isNew: closed.length > 0 && !processed.has(newLbl) && newLbl !== cur,
      });
    }
    steps.push({ type: "process", curLabel: cur, curSet, transitions: stepTrans });
  }

  if (dfaStates["∅"]) {
    dfaTrans["∅"] = {};
    for (const s of nfa.alpha) dfaTrans["∅"][s] = "∅";
  }

  return {
    dfaStates, dfaTrans, dfaStart: initLbl,
    dfaAccept: new Set(Object.keys(dfaStates).filter(k => dfaStates[k].isAccept)),
    steps,
  };
}

function simulateNFA(str, nfa) {
  const hasEps = Object.values(nfa.transitions).some(t => t["ε"] && t["ε"].length);
  const chars = str === "" ? [] : [...str];
  const trace = [];
  let cur = epsClosure([nfa.start], nfa);
  trace.push({ step: 0, sym: null, charIdx: -1, from: [], to: cur, desc: `Start: ε-closure({${nfa.start}}) = {${cur.join(",") || "∅"}}` });

  for (let i = 0; i < chars.length; i++) {
    const sym = chars[i];
    if (!nfa.alpha.includes(sym)) {
      trace.push({ step: i+1, sym, charIdx: i, from: cur, to: [], desc: `'${sym}' not in alphabet — REJECT`, error: true });
      return { trace, accepted: false };
    }
    const moved = moveSet(cur, sym, nfa);
    const next = hasEps ? epsClosure(moved, nfa) : moved;
    trace.push({
      step: i+1, sym, charIdx: i, from: cur, to: next,
      desc: hasEps
        ? `δ({${cur.join(",") || "∅"}}, ${sym}): move={${moved.join(",") || "∅"}} → ε-closure={${next.join(",") || "∅"}}`
        : `δ({${cur.join(",") || "∅"}}, ${sym}) = {${next.join(",") || "∅"}}`,
    });
    cur = next;
    if (!cur.length) {
      trace.push({ step: i+2, sym: "dead", charIdx: i, from: [], to: [], desc: "Dead state — REJECT", error: true });
      return { trace, accepted: false };
    }
  }
  return { trace, accepted: cur.some(s => nfa.accept.has(s)), finalStates: cur };
}

/* ══════════════════════════════════════════════════════════════
   GRAPH DRAWING ENGINE
══════════════════════════════════════════════════════════════ */
function computeLayout(states, W, H) {
  const R = 29, n = states.length, pos = {};
  if (!n) return { pos, R };
  if (n === 1) { pos[states[0]] = { x: W / 2, y: H / 2 }; return { pos, R }; }
  if (n <= 10) {
    const r = Math.min(W * .36, H * .36, 172);
    states.forEach((s, i) => {
      const a = 2 * Math.PI * i / n - Math.PI / 2;
      pos[s] = { x: W / 2 + r * Math.cos(a), y: H / 2 + r * Math.sin(a) };
    });
  } else {
    const cols = Math.ceil(Math.sqrt(n)), padX = 72, padY = 52;
    const sw = (W - 2 * padX) / cols, sh = (H - 2 * padY) / Math.ceil(n / cols);
    states.forEach((s, i) => {
      pos[s] = { x: padX + (i % cols) * sw + sw / 2, y: padY + Math.floor(i / cols) * sh + sh / 2 };
    });
  }
  return { pos, R };
}

function drawArrow(ctx, x, y, ang, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-8, -4); ctx.lineTo(-8, 4);
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore();
}

function drawGraph(canvas, states, alpha, transitions, startState, acceptStates,
                   hlStates = [], hlEdge = null, animProg = 1, visibleSet = null) {
  const W = canvas.offsetWidth || 640, H = 430;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.width = W + "px"; canvas.style.height = H + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr); ctx.clearRect(0, 0, W, H);

  // Only show states that have been revealed so far
  const vis = visibleSet ? states.filter(s => visibleSet.has(s)) : states;
  const { pos, R } = computeLayout(vis, W, H);
  if (!vis.length) return;

  // Build edge map for visible states only
  const eMap = {};
  for (const from of vis) {
    for (const sym of [...alpha, "ε"]) {
      const raw = (transitions[from] || {})[sym];
      const tgts = Array.isArray(raw) ? raw : (raw ? [raw] : []);
      for (const to of tgts) {
        if (!pos[to]) continue;
        const k = `${from}||${to}`;
        if (!eMap[k]) eMap[k] = [];
        eMap[k].push(sym);
      }
    }
  }

  // Draw edges
  Object.entries(eMap).forEach(([key, syms]) => {
    const [from, to] = key.split("||");
    if (!pos[from] || !pos[to]) return;
    const p1 = pos[from], p2 = pos[to];
    const lbl = syms.join(",");
    const isHl = hlEdge && hlEdge.from === from && hlEdge.to === to;
    const eCol = isHl ? "#8b7fff" : "rgba(139,127,255,.33)";
    const lCol = isHl ? "#f0c040" : "#3a3460";
    ctx.strokeStyle = eCol; ctx.lineWidth = isHl ? 2.5 : 1.5;

    if (from === to) {
      // ── SELF-LOOP: arc above node, label shows the input symbol ──
      ctx.globalAlpha = isHl ? 1 : 0.82;
      const loopR = 15;
      const cx = p1.x, cy = p1.y - R - loopR;
      // full circle loop positioned above the node
      ctx.beginPath();
      ctx.arc(cx, cy, loopR, 0.5, Math.PI * 2 - 0.5);
      ctx.stroke();
      // arrowhead at the bottom-right of the loop
      const endA = Math.PI * 2 - 0.5;
      const ex = cx + loopR * Math.cos(endA);
      const ey = cy + loopR * Math.sin(endA);
      drawArrow(ctx, ex, ey, endA + Math.PI / 2, eCol);
      ctx.globalAlpha = 1;
      // label above the loop
      ctx.fillStyle = lCol;
      ctx.font = "bold 12px JetBrains Mono,monospace";
      ctx.textAlign = "center";
      ctx.fillText(lbl, cx, cy - loopR - 5);
    } else {
      // ── CURVED EDGE between two different nodes ──
      const dx = p2.x - p1.x, dy = p2.y - p1.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / dist, uy = dy / dist;
      const px = -uy * 23, py = ux * 23;
      const mx = (p1.x + p2.x) / 2 + px, my = (p1.y + p2.y) / 2 + py;
      const sx = p1.x + ux * R, sy = p1.y + uy * R;
      const ex = p2.x - ux * R, ey = p2.y - uy * R;

      ctx.globalAlpha = isHl ? 1 : 0.72;
      if (isHl && animProg < 1) {
        // animated dot travelling along the bezier
        const pts = [];
        for (let i = 0; i <= Math.floor(50 * animProg); i++) {
          const t = i / 50;
          pts.push([
            (1-t)*(1-t)*sx + 2*(1-t)*t*mx + t*t*ex,
            (1-t)*(1-t)*sy + 2*(1-t)*t*my + t*t*ey,
          ]);
        }
        if (pts.length > 1) {
          ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
          ctx.stroke();
        }
        if (pts.length) {
          const lp = pts[pts.length-1];
          ctx.beginPath(); ctx.arc(lp[0], lp[1], 5, 0, 2 * Math.PI);
          ctx.fillStyle = "#8b7fff"; ctx.fill();
        }
      } else {
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
        if (animProg >= 1) {
          const t2 = .85;
          const ax = 2*(1-t2)*(mx-sx) + 2*t2*(ex-mx);
          const ay = 2*(1-t2)*(my-sy) + 2*t2*(ey-my);
          drawArrow(ctx, ex, ey, Math.atan2(ay, ax), eCol);
        }
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = lCol;
      ctx.font = "bold 12px JetBrains Mono,monospace";
      ctx.textAlign = "center"; ctx.fillText(lbl, mx, my - 8);
    }
    ctx.globalAlpha = 1;
  });

  // ── START ARROW ──
  if (pos[startState]) {
    const p = pos[startState];
    ctx.strokeStyle = "#f0c040"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(p.x - R - 28, p.y); ctx.lineTo(p.x - R - 3, p.y); ctx.stroke();
    drawArrow(ctx, p.x - R - 3, p.y, 0, "#f0c040");
  }

  // ── NODES ──
  vis.forEach(s => {
    if (!pos[s]) return;
    const { x, y } = pos[s];
    const isA = acceptStates instanceof Set ? acceptStates.has(s) : false;
    const isS = s === startState, isDead = s === "∅", isHl = hlStates.includes(s);

    // glow rings for highlighted state
    if (isHl) {
      [R+17, R+10, R+4].forEach((r, i) => {
        ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI);
        ctx.fillStyle = `rgba(139,127,255,${[.05,.11,.19][i]})`; ctx.fill();
      });
    }

    ctx.beginPath(); ctx.arc(x, y, R, 0, 2 * Math.PI);
    if      (isDead)    { ctx.fillStyle = "#0c0c1e"; ctx.strokeStyle = "rgba(255,255,255,.07)"; }
    else if (isHl)      { ctx.fillStyle = "rgba(139,127,255,.3)"; ctx.strokeStyle = "#8b7fff"; }
    else if (isA && isS){ ctx.fillStyle = "rgba(139,127,255,.18)"; ctx.strokeStyle = "#8b7fff"; }
    else if (isA)       { ctx.fillStyle = "rgba(0,221,184,.14)"; ctx.strokeStyle = "#00ddb8"; }
    else if (isS)       { ctx.fillStyle = "rgba(240,192,64,.14)"; ctx.strokeStyle = "#f0c040"; }
    else                { ctx.fillStyle = "rgba(139,127,255,.1)"; ctx.strokeStyle = "rgba(139,127,255,.38)"; }
    ctx.lineWidth = (isHl || isA || isS) ? 2.5 : 1.5;
    ctx.fill(); ctx.stroke();

    // double ring for accept states
    if (isA) {
      ctx.beginPath(); ctx.arc(x, y, R - 5, 0, 2 * Math.PI);
      ctx.strokeStyle = isHl ? "#8b7fff" : isS ? "#8b7fff" : "#00ddb8";
      ctx.lineWidth = 1.5; ctx.stroke();
    }

    // node label
    const tCol = isDead ? "#3a3a58" : isHl ? "#fff" : isA ? "#00ddb8" : isS ? "#f0c040" : "#b0a8f8";
    ctx.fillStyle = tCol;
    const fs = s.length > 7 ? 8 : s.length > 5 ? 10 : s.length > 3 ? 12 : 13;
    ctx.font = `bold ${fs}px JetBrains Mono,monospace`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(s, x, y);
  });
  ctx.textBaseline = "alphabetic";
}

/* ══════════════════════════════════════════════════════════════
   ANIMATED CANVAS COMPONENT
══════════════════════════════════════════════════════════════ */
function AnimCanvas({ states, alpha, transitions, startState, acceptStates, label, hlStates, hlEdge, visibleSet }) {
  const ref = useRef(null), raf = useRef(null), prog = useRef(1);

  const redraw = useCallback((p) => {
    if (ref.current)
      drawGraph(ref.current, states, alpha, transitions, startState, acceptStates,
                hlStates || [], hlEdge || null, p, visibleSet || null);
  }, [states, alpha, transitions, startState, acceptStates, hlStates, hlEdge, visibleSet]);

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(() => redraw(prog.current));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [redraw]);

  useEffect(() => {
    cancelAnimationFrame(raf.current);
    if (hlEdge) {
      const t0 = performance.now();
      const go = now => {
        const p = Math.min(1, (now - t0) / 520);
        prog.current = p; redraw(p);
        if (p < 1) raf.current = requestAnimationFrame(go);
      };
      raf.current = requestAnimationFrame(go);
    } else { prog.current = 1; redraw(1); }
    return () => cancelAnimationFrame(raf.current);
  }, [hlEdge, redraw]);

  return (
    <div className="cwrap">
      <span className="ctag">{label}</span>
      <canvas ref={ref} style={{ height: 430 }} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   DFA STEP-BY-STEP ANIMATOR
   — Transition table shown FIRST, then animated graph, then narrative
══════════════════════════════════════════════════════════════ */
function DFAAnimator({ result, nfa }) {
  const [stepIdx,  setStepIdx]  = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [speed,    setSpeed]    = useState(1300);
  const [hlEdge,   setHlEdge]   = useState(null);
  const [hlStates, setHlStates] = useState([]);
  const autoRef = useRef(null);

  const { steps, dfaStates, dfaTrans, dfaStart, dfaAccept } = result;
  const allLabels = Object.keys(dfaStates); // insertion order = discovery order

  // Map each label to the step index it was first revealed
  const revealedAt = {};
  steps.forEach((st, i) => {
    if (st.type === "init") {
      if (!(st.label in revealedAt)) revealedAt[st.label] = i;
    } else {
      st.transitions.forEach(tr => {
        if (tr.newLbl !== "∅" && tr.closed.length > 0 && !(tr.newLbl in revealedAt))
          revealedAt[tr.newLbl] = i;
      });
    }
  });
  // Dead state revealed whenever we first encounter ∅ target
  if ("∅" in dfaStates && !("∅" in revealedAt)) {
    const deadStep = steps.findIndex(st =>
      st.type === "process" && st.transitions.some(tr => tr.newLbl === "∅")
    );
    revealedAt["∅"] = deadStep >= 0 ? deadStep : steps.length - 1;
  }

  // Which states are visible at current step
  const visibleSet = new Set(allLabels.filter(l => (revealedAt[l] ?? 9999) <= stepIdx));

  // Which transitions cells have been "resolved" at current step
  // A cell is resolved if that state was processed in steps 0..stepIdx
  const resolvedStates = new Set(
    steps.slice(0, stepIdx + 1)
      .filter(s => s.type === "process")
      .map(s => s.curLabel)
  );

  const curStep = steps[stepIdx];
  const curActiveLabel = curStep?.type === "init" ? curStep.label : curStep?.curLabel;

  // Apply highlight for current step
  const applyStep = useCallback((idx) => {
    const st = steps[idx];
    if (!st) return;
    if (st.type === "init") {
      setHlStates([st.label]);
      setHlEdge(null);
    } else {
      setHlStates([st.curLabel]);
      // Animate first newly-added edge, or self-loop if applicable
      const newTr = st.transitions.find(t => t.newLbl !== "∅" && t.isNew);
      const selfTr = st.transitions.find(t => t.newLbl === st.curLabel);
      if (newTr)      setHlEdge({ from: st.curLabel, to: newTr.newLbl });
      else if (selfTr) setHlEdge({ from: st.curLabel, to: st.curLabel });
      else            setHlEdge(null);
    }
  }, [steps]);

  useEffect(() => { applyStep(stepIdx); }, [stepIdx, applyStep]);

  useEffect(() => {
    if (autoPlay) {
      autoRef.current = setInterval(() => {
        setStepIdx(i => {
          if (i >= steps.length - 1) { setAutoPlay(false); clearInterval(autoRef.current); return i; }
          return i + 1;
        });
      }, speed);
    } else clearInterval(autoRef.current);
    return () => clearInterval(autoRef.current);
  }, [autoPlay, speed, steps.length]);

  // DFA trans display for canvas
  const dfaTransDisp = {};
  for (const lbl of allLabels) {
    dfaTransDisp[lbl] = {};
    for (const sym of nfa.alpha)
      dfaTransDisp[lbl][sym] = (dfaTrans[lbl] || {})[sym] || "∅";
  }

  return (
    <div className="animshell">
      {/* Header + controls */}
      <div className="animhdr">
        <div className="animtitle">
          DFA Construction — Step by Step
          <span className="animbadge">animated</span>
        </div>
        <div className="animctrls">
          <button className="cbtn" onClick={() => { setStepIdx(0); setAutoPlay(false); }} disabled={stepIdx === 0}>⏮</button>
          <button className="cbtn" onClick={() => setStepIdx(i => Math.max(0, i - 1))} disabled={stepIdx === 0}>◀</button>
          <span className="stepctr">Step {stepIdx + 1} / {steps.length}</span>
          <button className="cbtn" onClick={() => setStepIdx(i => Math.min(steps.length - 1, i + 1))} disabled={stepIdx >= steps.length - 1}>▶</button>
          <button className="cbtn" onClick={() => { setStepIdx(steps.length - 1); setAutoPlay(false); }} disabled={stepIdx >= steps.length - 1}>⏭</button>
          <button className={`cbtn ${autoPlay ? "on" : ""}`} onClick={() => setAutoPlay(a => !a)}>
            {autoPlay ? "⏸ Pause" : "▶ Auto"}
          </button>
          <div className="spdrow">
            <span>Speed</span>
            <input type="range" min="300" max="2600" step="100"
              value={2900 - speed}
              onChange={e => setSpeed(2900 - parseInt(e.target.value))} />
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="pbar">
        <div className="pfill" style={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }} />
      </div>

      <div className="animbd">

        {/* ═══ 1. TRANSITION TABLE (shown first, rows revealed progressively) ═══ */}
        <div className="secdiv">DFA Transition Table</div>
        <div className="twrap">
          <table>
            <thead>
              <tr>
                <th>DFA State</th>
                <th>NFA Subset</th>
                {nfa.alpha.map(sym => (
                  <th key={sym}>δ(·,&nbsp;<span style={{ color: "var(--y)" }}>{sym}</span>)</th>
                ))}
                <th>Accept?</th>
              </tr>
            </thead>
            <tbody>
              {allLabels.map(lbl => {
                if (!visibleSet.has(lbl)) return null;
                const isA = dfaAccept.has(lbl), isS = lbl === dfaStart, isDead = lbl === "∅";
                const isActive = lbl === curActiveLabel;
                const isResolved = resolvedStates.has(lbl) || (curStep?.type === "init" && lbl === curActiveLabel);

                return (
                  <tr key={lbl} className={isActive ? "row-hi" : ""}>
                    {/* State name */}
                    <td className={isDead ? "cd" : isA && isS ? "cb" : isS ? "cs" : isA ? "ca" : ""}>
                      {isS && "→ "}{lbl}{isA && " ✓"}
                    </td>
                    {/* NFA subset */}
                    <td style={{ fontSize: 11, color: "var(--t2)" }}>
                      {"{"}{ dfaStates[lbl].nfaStates.join(",") || "∅" }{"}"}
                    </td>
                    {/* Transition cells */}
                    {nfa.alpha.map(sym => {
                      const target = (dfaTrans[lbl] || {})[sym] || "∅";
                      const isSelf  = target === lbl;
                      const isDTgt  = target === "∅";
                      const isNewNow = isActive && curStep?.transitions?.some(t => t.sym === sym && t.isNew);
                      // Only show cell content if this row's transitions have been computed
                      if (!isResolved) {
                        return <td key={sym} className="ct deadc" style={{ color: "var(--t3)", fontStyle: "italic" }}>—</td>;
                      }
                      return (
                        <td key={sym}
                          className={`ct${isDTgt ? " deadc" : isSelf ? " self" : isNewNow ? " newst" : ""}`}>
                          {target}
                        </td>
                      );
                    })}
                    {/* Accept column */}
                    <td>
                      {isA
                        ? <span className="pill pa" style={{ fontSize: 10 }}>Yes ✓</span>
                        : <span className="pill pg" style={{ fontSize: 10 }}>No</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {/* Color key */}
        <div className="colorkey" style={{ marginBottom: 14 }}>
          <span className="ck"><span style={{ color:"var(--a)", fontFamily:"var(--mono)", fontSize:11 }}>q0</span> = transition</span>
          <span className="ck"><span style={{ color:"var(--y)", fontFamily:"var(--mono)", fontSize:11 }}>q0</span> = self-loop</span>
          <span className="ck"><span style={{ color:"var(--g)", fontFamily:"var(--mono)", fontSize:11 }}>q0</span> = newly discovered</span>
          <span className="ck"><span style={{ color:"var(--t3)", fontFamily:"var(--mono)", fontSize:11 }}>—</span> = not yet computed</span>
        </div>

        {/* ═══ 2. ANIMATED DFA GRAPH (builds up as states are discovered) ═══ */}
        <div className="secdiv">DFA Graph</div>
        <AnimCanvas
          states={allLabels}
          alpha={nfa.alpha}
          transitions={dfaTransDisp}
          startState={dfaStart}
          acceptStates={dfaAccept}
          label="DFA — building step by step"
          hlStates={hlStates}
          hlEdge={hlEdge}
          visibleSet={visibleSet}
        />

        {/* ═══ 3. STEP NARRATIVE CARD ═══ */}
        <div className="secdiv">Current Step</div>
        {curStep && (
          <div className="scard" key={stepIdx}>
            <div className="scardhd">
              <div className="sbadge">{stepIdx + 1}</div>
              <div className="scardtitle">
                {curStep.type === "init"
                  ? `Initialize: ε-closure({${nfa.start}}) → DFA state ${curStep.label}`
                  : `Process DFA state "${curStep.curLabel}"`}
              </div>
            </div>
            <div className="scardbody">
              {curStep.type === "init" ? (
                <>
                  <p>NFA start: <span className="pill py">{nfa.start}</span></p>
                  {curStep.hasEps && <p style={{ marginTop: 4 }}>ε-transitions found — ε-closure computed.</p>}
                  <p style={{ marginTop: 6 }}>
                    Initial DFA state:&nbsp;
                    <span className="pill pa">{curStep.label}</span>
                    &nbsp;= {"{"}{curStep.set.join(",") || "∅"}{"}"}
                  </p>
                  {curStep.set.some(s => nfa.accept.has(s)) &&
                    <p style={{ marginTop: 4, color: "var(--a)" }}>✓ Accepting (contains an NFA accept state)</p>}
                </>
              ) : (
                <>
                  <p style={{ marginBottom: 8 }}>
                    DFA state: <span className="pill pp">{curStep.curLabel}</span>
                    &nbsp;= {"{"}{curStep.curSet.join(",") || "∅"}{"}"}
                  </p>
                  {curStep.transitions.map((tr, i) => (
                    <div className="drow" key={i}>
                      <span className="symlbl">{tr.sym}</span>
                      <span className="arrlbl">→ move</span>
                      <span className="pill py">{"{"}{tr.moved.join(",") || "∅"}{"}"}</span>
                      <span className="arrlbl">⟹ ε-closure =</span>
                      <span className={`pill ${tr.newLbl === "∅" ? "pg" : tr.isNew ? "pgr" : "pa"}`}>{tr.newLbl}</span>
                      {tr.isNew && <span className="nbadge">new state!</span>}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   STRING SIMULATOR
══════════════════════════════════════════════════════════════ */
function StringSim({ nfa }) {
  const [str,  setStr]  = useState("");
  const [sim,  setSim]  = useState(null);
  const [idx,  setIdx]  = useState(0);
  const [auto, setAuto] = useState(false);
  const [spd,  setSpd]  = useState(900);
  const timerRef = useRef(null);

  const run = () => { const res = simulateNFA(str, nfa); setSim(res); setIdx(0); setAuto(false); };

  useEffect(() => {
    if (auto && sim) {
      timerRef.current = setInterval(() => {
        setIdx(i => {
          if (i >= sim.trace.length - 1) { setAuto(false); clearInterval(timerRef.current); return i; }
          return i + 1;
        });
      }, spd);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [auto, sim, spd]);

  const chars = str === "" ? [] : [...str];
  const cur = sim ? sim.trace[idx] : null;
  const curCI = cur ? cur.charIdx : -1;

  return (
    <div className="simbox">
      <div className="simtitle">
        String Simulator
        <span className="simbadge">interactive</span>
      </div>
      <div className="simrow">
        <input
          value={str}
          onChange={e => { setStr(e.target.value); setSim(null); setAuto(false); }}
          placeholder={`Enter a string over {${nfa.alpha.join(", ")}} then press Enter…`}
          onKeyDown={e => e.key === "Enter" && run()}
        />
        <button className="simrun" onClick={run}>▶ Run</button>
      </div>

      {sim && (<>
        {/* Character strip */}
        <div className="strstrip" style={{ marginBottom: chars.length ? 28 : 8 }}>
          {chars.length === 0
            ? <span className="pill pg">ε (empty string)</span>
            : chars.map((ch, i) => {
                const cls = i < curCI ? "done" : i === curCI ? "cur" : "fut";
                return (
                  <div key={i} className={`sc ${cls}`}>
                    {ch}
                    {i === curCI && <span className="curlbl">reading</span>}
                  </div>
                );
              })}
        </div>

        {/* Live state info */}
        {cur && (
          <div style={{ marginBottom: 9, fontSize: 12, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            <span style={{ color: "var(--t3)" }}>Active states:</span>
            {cur.to.length
              ? cur.to.map(s => <span key={s} className={`pill ${nfa.accept.has(s) ? "pa" : "pp"}`}>{s}</span>)
              : <span className="pill pr">∅ dead</span>}
            {cur.sym && cur.sym !== "dead" &&
              <span style={{ marginLeft: 6, fontSize: 12, color: "var(--t3)" }}>
                symbol: <strong style={{ color: "var(--y)" }}>{cur.sym}</strong>
              </span>}
          </div>
        )}
        {cur && (
          <div style={{ padding: "7px 11px", background: "var(--bg3)", borderRadius: "var(--rs)", border: "1px solid var(--bdr)", fontSize: 12, fontFamily: "var(--mono)", color: "var(--t2)", marginBottom: 10 }}>
            {cur.desc}
          </div>
        )}

        {/* Step nav */}
        <div className="simnav">
          <button className="snbtn" onClick={() => { setIdx(0); setAuto(false); }} disabled={idx === 0}>⏮</button>
          <button className="snbtn" onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0}>◀ Prev</button>
          <span className="simctr">Step {idx + 1} / {sim.trace.length}</span>
          <button className="snbtn" onClick={() => setIdx(i => Math.min(sim.trace.length - 1, i + 1))} disabled={idx >= sim.trace.length - 1}>Next ▶</button>
          <button className="snbtn" onClick={() => { setIdx(sim.trace.length - 1); setAuto(false); }} disabled={idx >= sim.trace.length - 1}>⏭</button>
          <button className={`snbtn ${auto ? "on" : ""}`} onClick={() => setAuto(a => !a)}>
            {auto ? "⏸ Pause" : "▶ Auto"}
          </button>
          <div className="spdrow">
            <span>Speed</span>
            <input type="range" min="200" max="2000" step="100" value={2200 - spd}
              onChange={e => setSpd(2200 - parseInt(e.target.value))} />
          </div>
        </div>

        {/* Trace table */}
        <div className="twrap">
          <table>
            <thead>
              <tr><th>#</th><th>Symbol</th><th>From states</th><th>→ To states</th><th>δ Transition</th></tr>
            </thead>
            <tbody>
              {sim.trace.map((row, i) => (
                <tr key={i} style={{ cursor: "pointer" }} onClick={() => setIdx(i)}>
                  <td className={i === idx ? "cact" : ""}>{i}</td>
                  <td className={i === idx ? "cact" : ""} style={{ color: "var(--y)", fontWeight: 700 }}>
                    {row.sym === null ? <span style={{ color: "var(--t3)" }}>—</span>
                     : row.sym === "dead" ? <span style={{ color: "var(--r)" }}>✗</span>
                     : row.sym}
                  </td>
                  <td className={i === idx ? "cact" : ""}>
                    {row.from.length
                      ? row.from.map(s => <span key={s} className="pill pp" style={{ fontSize: 10 }}>{s}</span>)
                      : "—"}
                  </td>
                  <td className={i === idx ? "cact" : row.error ? "cs" : ""}>
                    {row.to.length
                      ? row.to.map(s => <span key={s} className={`pill ${nfa.accept.has(s) ? "pa" : "pp"}`} style={{ fontSize: 10 }}>{s}</span>)
                      : <span className="pill pr" style={{ fontSize: 10 }}>∅</span>}
                  </td>
                  <td className={i === idx ? "cact" : ""} style={{ fontSize: 11, color: "var(--t3)", maxWidth: 260 }}>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {idx === sim.trace.length - 1 && (
          <div className={`simres ${sim.accepted ? "acc" : "rej"}`}>
            {sim.accepted
              ? `✓ ACCEPTED — "${str || "ε"}" is in the language  (final: {${sim.finalStates?.join(",")}})`
              : `✗ REJECTED — "${str || "ε"}" is not in the language`}
          </div>
        )}
      </>)}

      {!sim && (
        <div style={{ fontSize: 13, color: "var(--t3)", textAlign: "center", padding: "18px 0" }}>
          Enter a string and press Enter or click ▶ Run to trace the NFA step by step.
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   TRANSITION TABLES COMPONENT
   Shows NFA table (with set-valued cells) + DFA table side by side
══════════════════════════════════════════════════════════════ */
function TransitionTables({ nfa, result }) {
  const dfaLabels  = Object.keys(result.dfaStates);
  const dfaTrans   = result.dfaTrans;
  const dfaAccept  = result.dfaAccept;
  const dfaStart   = result.dfaStart;

  // Check if NFA has ε-transitions
  const hasEps = Object.values(nfa.transitions).some(t => t["ε"] && t["ε"].length > 0);

  // NFA columns = alpha + (ε if present)
  const nfaCols = hasEps ? [...nfa.alpha, "ε"] : nfa.alpha;

  // Helper: classify a DFA state for row coloring
  const dfaRowClass = (lbl) => {
    const isA = dfaAccept.has(lbl), isS = lbl === dfaStart;
    if (isA && isS) return "cb";
    if (isS) return "cs";
    if (isA) return "ca";
    if (lbl === "∅") return "cd";
    return "";
  };

  // NFA cell: may be empty, single, or multiple targets
  const renderNFACell = (state, sym) => {
    const targets = (nfa.transitions[state] || {})[sym] || [];
    if (!targets.length) return <td key={sym} className="nfa-cell-empty">∅</td>;
    if (targets.length === 1) return <td key={sym} className="nfa-cell-set">{"{" + targets[0] + "}"}</td>;
    return (
      <td key={sym} className="nfa-cell-multi">
        {"{" + targets.join(", ") + "}"}
      </td>
    );
  };

  // DFA cell coloring
  const dfaCellClass = (from, sym) => {
    const target = (dfaTrans[from] || {})[sym] || "∅";
    if (target === "∅") return "dfa-cell dead";
    if (target === from) return "dfa-cell self";
    if (dfaAccept.has(target)) return "dfa-cell accept-state";
    return "dfa-cell";
  };

  return (
    <div style={{ animation: "paneIn .28s ease" }}>
      <div className="infobox" style={{ marginBottom: 18 }}>
        The <strong>NFA table</strong> shows set-valued transitions — a cell may contain multiple target states.
        The <strong>DFA table</strong> is produced by subset construction: each DFA state is named after the
        NFA states it represents (e.g. <strong>q0q1</strong> = {"{"}<strong>q0, q1</strong>{"}"}).
        Every DFA cell contains exactly one target state.
      </div>

      <div className="ttab-wrap">

        {/* ── NFA TABLE ── */}
        <div className="ttab-card">
          <div className="ttab-card-hd nfa-hd">
            <div className="ttab-card-title">
              NFA Transition Table
              <span className="ttab-badge nfa">NFA</span>
            </div>
            <div style={{ fontSize: 10, color: "var(--t3)" }}>
              {nfa.states.length} states · {nfaCols.length} symbol{nfaCols.length !== 1 ? "s" : ""}
            </div>
          </div>
          <div className="ttab-card-body">
            <div className="twrap" style={{ marginBottom: 8 }}>
              <table>
                <thead>
                  <tr>
                    <th>State</th>
                    {nfaCols.map(sym => (
                      <th key={sym} className={sym === "ε" ? "eps-col" : ""}>
                        δ(·,&nbsp;{sym === "ε" ? <span style={{ color: "var(--or)" }}>ε</span> : <span style={{ color: "var(--y)" }}>{sym}</span>})
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {nfa.states.map(s => {
                    const isA = nfa.accept.has(s), isS = s === nfa.start;
                    return (
                      <tr key={s}>
                        <td className={isA && isS ? "cb" : isS ? "cs" : isA ? "ca" : ""}>
                          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                            {isS && <span style={{ color: "var(--y)", fontSize: 13 }}>→</span>}
                            <span>{s}</span>
                            {isA && <span style={{ color: "var(--a)", fontSize: 11 }}>✓</span>}
                          </div>
                        </td>
                        {nfaCols.map(sym => renderNFACell(s, sym))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {/* NFA legend */}
            <div className="table-summary">
              <span className="state-chip chip-start">→ q</span><span>start</span>
              <span className="state-chip chip-accept">q ✓</span><span>accept</span>
              <span className="state-chip chip-both">→ q ✓</span><span>start &amp; accept</span>
            </div>
            <div className="table-summary" style={{ marginTop: 6 }}>
              <span style={{ color: "var(--p)", fontFamily: "var(--mono)", fontSize: 11 }}>{"{q0}"}</span><span>= single target</span>
              <span style={{ color: "var(--or)", fontFamily: "var(--mono)", fontSize: 11 }}>{"{q0, q1}"}</span><span>= multiple targets (NFA branch)</span>
              <span style={{ color: "var(--t3)", fontStyle: "italic", fontSize: 11 }}>∅</span><span>= undefined</span>
            </div>
          </div>
        </div>

        {/* ── DFA TABLE ── */}
        <div className="ttab-card">
          <div className="ttab-card-hd dfa-hd">
            <div className="ttab-card-title">
              DFA Transition Table
              <span className="ttab-badge dfa">DFA</span>
            </div>
            <div style={{ fontSize: 10, color: "var(--t3)" }}>
              {dfaLabels.length} states · {nfa.alpha.length} symbol{nfa.alpha.length !== 1 ? "s" : ""}
            </div>
          </div>
          <div className="ttab-card-body">
            <div className="twrap" style={{ marginBottom: 8 }}>
              <table>
                <thead>
                  <tr>
                    <th>DFA State</th>
                    <th>NFA Subset</th>
                    {nfa.alpha.map(sym => (
                      <th key={sym}>δ(·,&nbsp;<span style={{ color: "var(--y)" }}>{sym}</span>)</th>
                    ))}
                    <th>Accept?</th>
                  </tr>
                </thead>
                <tbody>
                  {dfaLabels.map(lbl => {
                    const isA = dfaAccept.has(lbl), isS = lbl === dfaStart, isDead = lbl === "∅";
                    return (
                      <tr key={lbl}>
                        <td className={dfaRowClass(lbl)}>
                          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                            {isS && <span style={{ color: "var(--y)", fontSize: 13 }}>→</span>}
                            <span>{lbl}</span>
                            {isA && <span style={{ color: "var(--a)", fontSize: 11 }}>✓</span>}
                          </div>
                        </td>
                        {/* NFA subset */}
                        <td style={{ fontSize: 11, color: "var(--t2)", fontFamily: "var(--mono)" }}>
                          {isDead
                            ? <span style={{ color: "var(--t3)", fontStyle: "italic" }}>∅</span>
                            : <span>{"{" + result.dfaStates[lbl].nfaStates.join(", ") + "}"}</span>}
                        </td>
                        {/* Transition cells */}
                        {nfa.alpha.map(sym => {
                          const target = (dfaTrans[lbl] || {})[sym] || "∅";
                          return (
                            <td key={sym} className={dfaCellClass(lbl, sym)}>
                              {target}
                            </td>
                          );
                        })}
                        {/* Accept */}
                        <td>
                          {isA
                            ? <span className="pill pa" style={{ fontSize: 10 }}>Yes ✓</span>
                            : <span className="pill pg" style={{ fontSize: 10 }}>No</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {/* DFA legend */}
            <div className="table-summary">
              <span className="state-chip chip-start">→ q</span><span>start</span>
              <span className="state-chip chip-accept">q ✓</span><span>accept</span>
              <span className="state-chip chip-dead">∅</span><span>dead state</span>
            </div>
            <div className="table-summary" style={{ marginTop: 6 }}>
              <span style={{ color: "var(--a)", fontFamily: "var(--mono)", fontSize: 11 }}>q0q1</span><span>= normal transition</span>
              <span style={{ color: "var(--y)", fontFamily: "var(--mono)", fontSize: 11 }}>q0q1</span><span>= self-loop</span>
              <span style={{ color: "var(--g)", fontFamily: "var(--mono)", fontSize: 11 }}>q0q1</span><span>= accept state target</span>
            </div>
          </div>
        </div>

      </div>{/* ttab-wrap */}

      {/* ── Comparison summary ── */}
      <div style={{ background: "var(--sur)", border: "1px solid var(--bdr)", borderRadius: "var(--rl2)", padding: "16px 18px", marginTop: 4 }}>
        <div className="secdiv" style={{ marginTop: 0 }}>Subset Correspondence</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          {dfaLabels.filter(l => l !== "∅").map(lbl => {
            const isA = dfaAccept.has(lbl), isS = lbl === dfaStart;
            return (
              <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 5, background: "var(--bg3)", border: "1px solid var(--bdr)", borderRadius: 8, padding: "5px 10px", fontSize: 12 }}>
                <span className={`state-chip ${isA && isS ? "chip-both" : isS ? "chip-start" : isA ? "chip-accept" : "chip-normal"}`}>
                  {lbl}
                </span>
                <span style={{ color: "var(--t3)", fontSize: 11 }}>=</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--t2)" }}>
                  {"{"}{result.dfaStates[lbl].nfaStates.join(", ")}{"}"}
                </span>
              </div>
            );
          })}
          {dfaLabels.includes("∅") && (
            <div style={{ display: "flex", alignItems: "center", gap: 5, background: "var(--bg3)", border: "1px solid var(--bdr)", borderRadius: 8, padding: "5px 10px", fontSize: 12 }}>
              <span className="state-chip chip-dead">∅</span>
              <span style={{ color: "var(--t3)", fontSize: 11 }}>=</span>
              <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--t3)", fontStyle: "italic" }}>dead state</span>
            </div>
          )}
        </div>
        <p style={{ fontSize: 11, color: "var(--t3)", marginTop: 10, lineHeight: 1.7 }}>
          Each DFA state name is the sorted concatenation of its NFA state set.
          A DFA state is <span style={{ color: "var(--a)" }}>accepting</span> if any of its NFA states is an accept state.
          The <span style={{ color: "var(--t3)", fontStyle: "italic" }}>∅ dead state</span> is reached when no NFA state is active.
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   EXAMPLES
══════════════════════════════════════════════════════════════ */
const EXAMPLES = [
  { states: "q0, q1, q2",     alpha: "a, b", start: "q0", accept: "q2", trans: "q0,a→q0 q1\nq0,b→q0\nq1,b→q2\nq1,a→\nq2,a→\nq2,b→",     label: "Ends with 'ab'" },
  { states: "q0, q1, q2",     alpha: "a, b", start: "q0", accept: "q2", trans: "q0,a→q0 q1\nq0,b→q0\nq1,a→q2\nq1,b→\nq2,a→q2\nq2,b→q2", label: "Contains 'aa'" },
  { states: "q0, q1, q2, q3", alpha: "a, b", start: "q0", accept: "q3", trans: "q0,ε→q1\nq0,a→q0\nq1,a→q2\nq2,b→q3\nq3,a→\nq3,b→",       label: "ε-NFA example" },
  { states: "q0, q1, q2",     alpha: "0, 1", start: "q0", accept: "q0", trans: "q0,0→q0 q1\nq0,1→q0\nq1,0→q2\nq1,1→\nq2,0→\nq2,1→q0",   label: "Binary div by 3" },
];

/* ══════════════════════════════════════════════════════════════
   INPUT VALIDATION
══════════════════════════════════════════════════════════════ */
function validateInput(fields) {
  const errs = {};
  const { states: rs, alpha: ra, start: rstart, accept: racc, trans: rtrans } = fields;
  if (!rs.trim()) errs.states = "States cannot be empty.";
  if (!ra.trim()) errs.alpha  = "Alphabet cannot be empty.";
  if (!rstart.trim()) errs.start = "Start state is required.";
  if (Object.keys(errs).length) return { errs, nfa: null };

  const states = rs.split(",").map(s => s.trim()).filter(Boolean);
  if (!states.length) return { errs: { states: "No valid states." }, nfa: null };
  if (new Set(states).size !== states.length) return { errs: { states: "Duplicate states found." }, nfa: null };

  const alpha = ra.split(",").map(s => s.trim()).filter(Boolean);
  if (!alpha.length) return { errs: { alpha: "No valid symbols." }, nfa: null };
  if (!states.includes(rstart.trim())) return { errs: { start: `"${rstart.trim()}" not in states list.` }, nfa: null };

  const accList = racc.trim() ? racc.split(",").map(s => s.trim()).filter(Boolean) : [];
  for (const a of accList)
    if (!states.includes(a)) return { errs: { accept: `"${a}" not in states list.` }, nfa: null };

  const transitions = {};
  for (const st of states) transitions[st] = {};
  const lines = rtrans.trim() ? rtrans.split("\n").map(l => l.trim()).filter(Boolean) : [];
  for (const line of lines) {
    const m = line.match(/^(.+?),(.+?)→(.*)$/);
    if (!m) return { errs: { trans: `Invalid format: "${line}"\nExpected: state,symbol→targets` }, nfa: null };
    const [, from, sym, toStr] = m;
    const ft = from.trim(), st2 = sym.trim();
    if (!states.includes(ft)) return { errs: { trans: `Unknown state "${ft}".` }, nfa: null };
    if (st2 !== "ε" && !alpha.includes(st2)) return { errs: { trans: `Symbol "${st2}" not in alphabet.` }, nfa: null };
    const targets = toStr.trim() ? toStr.trim().split(/\s+/).filter(Boolean) : [];
    for (const t of targets)
      if (!states.includes(t)) return { errs: { trans: `Unknown target state "${t}".` }, nfa: null };
    if (!transitions[ft][st2]) transitions[ft][st2] = [];
    transitions[ft][st2].push(...targets);
  }

  return { errs: {}, nfa: { states, alpha, start: rstart.trim(), accept: new Set(accList), transitions } };
}

/* ══════════════════════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════════════════════ */
export default function App() {
  const [sec,    setSec]    = useState("converter");
  const [tab,    setTab]    = useState("steps");
  const [fields, setFields] = useState({ states: "", alpha: "", start: "", accept: "", trans: "" });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [nfa,    setNfa]    = useState(null);

  const setField = (k, v) => { setFields(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: null })); };

  const runConversion = () => {
    const { errs, nfa: parsed } = validateInput(fields);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setNfa(parsed);
    setResult(subsetConstruction(parsed));
    setTab("steps");
  };

  const reset = () => {
    setFields({ states: "", alpha: "", start: "", accept: "", trans: "" });
    setErrors({}); setResult(null); setNfa(null); setTab("steps");
  };

  // DFA display data
  let dfaLabels = [], dfaTransDisp = {}, dfaStart = "", dfaAccept = new Set();
  if (result && nfa) {
    dfaLabels = Object.keys(result.dfaStates);
    dfaStart  = result.dfaStart;
    dfaAccept = result.dfaAccept;
    for (const lbl of dfaLabels) {
      dfaTransDisp[lbl] = {};
      for (const sym of nfa.alpha)
        dfaTransDisp[lbl][sym] = (result.dfaTrans[lbl] || {})[sym] || "∅";
    }
  }

  const TABS = [
    { id: "steps",   label: "Step-by-step" },
    { id: "tables",  label: "Transition Tables" },
    { id: "string",  label: "String Simulator" },
    { id: "nfa-viz", label: "NFA Graph" },
    { id: "dfa-viz", label: "DFA Graph" },
  ];

  return (
    <>
      <style>{CSS}</style>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-brand">
          <div className="nav-logo">N→D</div>
          <div>
            <div className="nav-name">NFA → DFA Converter</div>
            <span className="nav-sub">Subset Construction Visualizer</span>
          </div>
        </div>
        <div className="nav-tabs">
          <button className={`nav-tab ${sec === "converter" ? "active" : ""}`} onClick={() => setSec("converter")}>Converter</button>
          <button className={`nav-tab ${sec === "guide" ? "active" : ""}`} onClick={() => setSec("guide")}>Guide</button>
        </div>
      </nav>

      {sec === "converter" && (<>
        {/* ── HERO ── */}
        <div className="hero">
          <h1 className="hero-h1">Subset Construction — NFA to DFA</h1>
          <p className="hero-p">Define an NFA, watch it convert step-by-step with an animated DFA graph, explore transition tables, and simulate input strings with live traces.</p>
          <div className="badges">
            <span className="badge bp">ε-closure</span>
            <span className="badge ba">Animated DFA build</span>
            <span className="badge by">q0q1-style naming</span>
            <span className="badge bg">String simulator</span>
          </div>
        </div>

        <div className="layout">
          {/* ── SIDEBAR ── */}
          <div className="sidebar">
            <div className="sec-lbl">NFA Definition</div>
            <div className="icard">
              <div className="ctitle">States &amp; Alphabet</div>
              <label>States (comma-separated)</label>
              <input className={errors.states ? "err" : ""} value={fields.states}
                onChange={e => setField("states", e.target.value)} placeholder="q0, q1, q2" />
              {errors.states && <div className="emsg">⚠ {errors.states}</div>}

              <label>Alphabet (comma-separated)</label>
              <input className={errors.alpha ? "err" : ""} value={fields.alpha}
                onChange={e => setField("alpha", e.target.value)} placeholder="a, b" />
              {errors.alpha && <div className="emsg">⚠ {errors.alpha}</div>}

              <label>Start state</label>
              <input className={errors.start ? "err" : ""} value={fields.start}
                onChange={e => setField("start", e.target.value)} placeholder="q0" />
              {errors.start && <div className="emsg">⚠ {errors.start}</div>}

              <label>Accept states (comma-separated)</label>
              <input className={errors.accept ? "err" : ""} value={fields.accept}
                onChange={e => setField("accept", e.target.value)} placeholder="q2" />
              {errors.accept && <div className="emsg">⚠ {errors.accept}</div>}
            </div>

            <div className="icard">
              <div className="ctitle">Transition Function</div>
              <div className="helper" style={{ marginBottom: 9 }}>
                Format: <code style={{ color: "var(--p)" }}>state,symbol→t1 t2</code><br />
                Use <code style={{ color: "var(--a)" }}>ε</code> for epsilon. Blank targets = undefined.
              </div>
              <textarea className={errors.trans ? "err" : ""} value={fields.trans}
                onChange={e => setField("trans", e.target.value)}
                placeholder={"q0,a→q0 q1\nq0,b→q0\nq1,b→q2\nq1,a→\nq2,a→\nq2,b→"} />
              {errors.trans && <div className="emsg">⚠ {errors.trans}</div>}
            </div>

            <button className="btn btn-p" onClick={runConversion}>▶ Run Subset Construction</button>
            <button className="btn btn-g" onClick={reset}>↺ Reset</button>

            <div className="sec-lbl" style={{ marginTop: 20 }}>Quick Examples</div>
            {EXAMPLES.map((ex, i) => (
              <button key={i} className="exbtn"
                onClick={() => { setFields({ states: ex.states, alpha: ex.alpha, start: ex.start, accept: ex.accept, trans: ex.trans }); setErrors({}); }}>
                <span style={{ color: "var(--p)" }}>◈</span> {ex.label}
              </button>
            ))}
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="rpanel">
            <div className="tabbar">
              {TABS.map(t => (
                <div key={t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
                  {t.label}
                </div>
              ))}
            </div>

            <div className="tcontent">

              {/* STEP-BY-STEP */}
              <div className={`tpane ${tab === "steps" ? "active" : ""}`}>
                {!result ? (
                  <div className="empty">
                    <div className="eicon">⟨⟩</div>
                    <h3>No automaton yet</h3>
                    <p>Fill in the NFA definition and click "Run Subset Construction".</p>
                  </div>
                ) : (
                  <>
                    <div className="infobox">
                      DFA states are named by concatenating their NFA state sets —
                      e.g. <strong>q0q1</strong> = {"{"}<strong>q0, q1</strong>{"}"}.
                      The transition table appears first and fills in row by row as each state is processed.
                      Click ▶ Auto to animate, or step manually.
                    </div>
                    <DFAAnimator result={result} nfa={nfa} />
                    <div className="notice">
                      <span>✓</span>
                      <span>
                        Complete — {Object.keys(result.dfaStates).length} DFA states from {nfa.states.length} NFA states ·{" "}
                        {result.dfaAccept.size} accepting state(s)
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* TRANSITION TABLES */}
              <div className={`tpane ${tab === "tables" ? "active" : ""}`}>
                {!result ? (
                  <div className="empty">
                    <div className="eicon">⊞</div>
                    <h3>No tables yet</h3>
                    <p>Run the converter to see both the NFA and DFA transition tables.</p>
                  </div>
                ) : (
                  <TransitionTables nfa={nfa} result={result} />
                )}
              </div>

              {/* STRING SIMULATOR */}
              <div className={`tpane ${tab === "string" ? "active" : ""}`}>
                {!nfa ? (
                  <div className="empty">
                    <div className="eicon">▶</div>
                    <h3>Run the converter first</h3>
                    <p>Define your NFA and run subset construction to enable the string simulator.</p>
                  </div>
                ) : (
                  <>
                    <StringSim nfa={nfa} />
                    <div className="infobox">
                      The active NFA state set at each step corresponds directly to a DFA state
                      produced by subset construction.
                    </div>
                  </>
                )}
              </div>

              {/* NFA GRAPH */}
              <div className={`tpane ${tab === "nfa-viz" ? "active" : ""}`}>
                {!nfa ? (
                  <div className="empty">
                    <div className="eicon">◉</div>
                    <h3>NFA graph</h3>
                    <p>Run the converter to visualize the NFA.</p>
                  </div>
                ) : (
                  <>
                    <div className="legend">
                      <div className="legin"><div className="legdot" style={{ background: "rgba(139,127,255,.5)", border: "2px solid #8b7fff" }} /> Normal</div>
                      <div className="legin"><div className="legdot" style={{ background: "rgba(0,221,184,.2)", border: "2px solid #00ddb8" }} /> Accept</div>
                      <div className="legin"><div className="legdot" style={{ background: "rgba(240,192,64,.2)", border: "2px solid #f0c040" }} /> Start</div>
                    </div>
                    <AnimCanvas
                      states={nfa.states} alpha={nfa.alpha} transitions={nfa.transitions}
                      startState={nfa.start} acceptStates={nfa.accept}
                      label="NFA — original automaton"
                      hlStates={[]} hlEdge={null} />
                    <div className="infobox" style={{ marginTop: 8 }}>
                      Self-loops are drawn as circles above each state. The label shows the input symbol that triggers the self-transition.
                    </div>
                  </>
                )}
              </div>

              {/* DFA GRAPH (full, static) */}
              <div className={`tpane ${tab === "dfa-viz" ? "active" : ""}`}>
                {!result ? (
                  <div className="empty">
                    <div className="eicon">◎</div>
                    <h3>DFA graph</h3>
                    <p>Run the converter to visualize the resulting DFA.</p>
                  </div>
                ) : (
                  <>
                    <div className="legend">
                      <div className="legin"><div className="legdot" style={{ background: "rgba(139,127,255,.5)", border: "2px solid #8b7fff" }} /> Normal</div>
                      <div className="legin"><div className="legdot" style={{ background: "rgba(0,221,184,.2)", border: "2px solid #00ddb8" }} /> Accept</div>
                      <div className="legin"><div className="legdot" style={{ background: "rgba(240,192,64,.2)", border: "2px solid #f0c040" }} /> Start</div>
                      <div className="legin"><div className="legdot" style={{ background: "#0c0c1e", border: "1px solid rgba(255,255,255,.07)" }} /> Dead (∅)</div>
                    </div>
                    <AnimCanvas
                      states={dfaLabels} alpha={nfa.alpha} transitions={dfaTransDisp}
                      startState={dfaStart} acceptStates={dfaAccept}
                      label="DFA — complete subset construction result"
                      hlStates={[]} hlEdge={null} />
                    <div className="secdiv">State Mapping</div>
                    <div className="mapgrid">
                      {dfaLabels.map(k => (
                        <span key={k} className={`mappill ${dfaAccept.has(k) ? "acc" : ""}`}>
                          {k} = {"{"}{result.dfaStates[k].nfaStates.join(",") || "∅"}{"}"}
                          {dfaAccept.has(k) ? " ✓" : ""}
                        </span>
                      ))}
                    </div>
                    <p style={{ fontSize: 11, color: "var(--t3)", marginTop: 10 }}>
                      Naming: single state q0 → <strong>q0</strong> · multiple states q0,q1 → <strong>q0q1</strong> · empty set → <strong>∅</strong>
                    </p>
                  </>
                )}
              </div>

            </div>{/* tcontent */}
          </div>{/* rpanel */}
        </div>{/* layout */}
      </>)}

      {/* ── GUIDE ── */}
      {sec === "guide" && (
        <div style={{ maxWidth: 740, margin: "0 auto", padding: "26px 20px" }}>
          <div className="infobox">
            <strong>Subset Construction</strong> converts any NFA into an equivalent DFA.
            DFA state names reflect the NFA subsets they contain:
            <strong> q0q1</strong> is the DFA state representing NFA states q0 and q1 being simultaneously active.
          </div>
          <div className="guidec">
            <h3>Algorithm</h3>
            <ol>
              <li>ε-closure(start) → initial DFA state (e.g. q0 or q0q1)</li>
              <li>For each DFA state S and symbol a: compute move(S,a) then ε-closure</li>
              <li>If result is a new subset, create a new DFA state with concatenated name</li>
              <li>A DFA state is accepting iff it contains any NFA accept state</li>
              <li>∅ is the dead state for all undefined transitions</li>
            </ol>
          </div>
          <div className="guidec">
            <h3>State Naming Convention</h3>
            <ul>
              <li>Single NFA state q0 → DFA state <strong>q0</strong></li>
              <li>NFA states q0, q1 → DFA state <strong>q0q1</strong></li>
              <li>NFA states q0, q1, q2 → DFA state <strong>q0q1q2</strong></li>
              <li>Empty set → dead state <strong>∅</strong></li>
            </ul>
          </div>
          <div className="guidec">
            <h3>Input Format</h3>
            <div className="twrap">
              <table>
                <thead><tr><th>Field</th><th>Example</th><th>Notes</th></tr></thead>
                <tbody>
                  <tr><td>States</td><td>q0, q1, q2</td><td>Comma-separated identifiers</td></tr>
                  <tr><td>Alphabet</td><td>a, b</td><td>Comma-separated symbols</td></tr>
                  <tr><td>Start</td><td>q0</td><td>Must be in the states list</td></tr>
                  <tr><td>Accept</td><td>q1, q2</td><td>Can be empty (no accepting states)</td></tr>
                  <tr><td>Transition</td><td>q0,a→q1 q2</td><td>Space-separated targets for NFA branching</td></tr>
                  <tr><td>Epsilon</td><td>q0,ε→q1</td><td>Use ε character (U+03B5)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <button className="btn btn-g" style={{ maxWidth: 200 }} onClick={() => setSec("converter")}>← Back to Converter</button>
        </div>
      )}

      {/* ── FOOTER ── */}
      <footer>
        <div className="ftxt">NFA → DFA Subset Construction Visualizer · Animated Edition</div>
        <div className="flinks">
          <span onClick={() => setSec("guide")}>Guide</span>
          <span onClick={() => { setFields({ ...EXAMPLES[2] }); setErrors({}); setSec("converter"); }}>ε-NFA example</span>
          <span onClick={reset}>Reset</span>
        </div>
      </footer>
    </>
  );
}
