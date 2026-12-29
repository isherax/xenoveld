import { useId } from 'react'
import { species } from '../content/vespera'
import type { SpeciesId } from '../content/vespera'

type IllustrationProps = { foilSurfaceId?: string }

function Emberhorn({ foilSurfaceId }: IllustrationProps) {
  return <>
    <path fill="#34251d" d="m43 129 20-30 30-10 22-21 45-7 32 9 23 22 17-8 9 10-5 20-20 12-29 1-7 19-16 5-13-3-7-26-22 8-11 20-20 2-7-9 5-26-17-1-16 16Z"/>
    <path fill="#9d4f32" d="m55 112 32-19 20 2 17-24 34-7 16 22-19 19-29 3-24 11-27-10-25 16Zm94 10 12-15 17-2 12 13-13 12-3 15-12 2Zm-52-6 19 6-10 22-15 3-5-7Z"/>
    <path id={foilSurfaceId} fill="#c7784b" d="m120 72 22-17 19-2 15 13-12 19-27 4-16-5Zm49 17 20-17 23 17 0 16-16 11-23-11Zm-80 8 15-13 21 3-3 15-20 10Z"/>
    <path fill="#e69f61" d="m134 63 18-7 11 8-18 6-17 12Zm49 24 11-10 15 14-7 1-8-6Zm-87 9 11-7 9 3-13 5Z"/>
    <path fill="#e9b470" d="m208 96 10-13 4-15 6 6 3 12-9 18Zm13 13 14-9 10-16 5 1-2 14-13 15Zm-63-47 10-16 2-12 7 11-1 16-9 11Zm-28 4 3-14 8-9 1 11-5 12Z"/>
    <path fill="#593021" d="m190 109 23-6 10 8-8 12-16 1-11-7Zm-82-9 9 4-11 7-16 2Zm39-11 17-4-7 13-18 6Z"/>
    <path fill="#ffdb83" d="m207 104 8-2-2 4-5 1Z"/>
    <path d="m118 80 10 11 13 3m40-10-9 15 19 9m-41 19 12 4 13-4m-85 11 14 2" fill="none" stroke="#43291e" strokeWidth="2"/>
  </>
}

function Riftwing({ foilSurfaceId }: IllustrationProps) {
  return <>
    <path fill="#204742" d="m139 92-24-26-56-26-34 2 15 14 31 16 12 19 40 14-31 16-6 25 19-11 28-7 13-20 18 2 20 17 28 3 19 15-8-24-30-19 30-11 19-28 29-19-33-2-54 21-27 27-9-5Z"/>
    <path id={foilSurfaceId} fill="#42877a" d="m135 92-24-23-48-20-26-4 18 11 27 14 10 13 35 17Zm44 1 25-27 42-16 22-5-23 15-15 18-16 12-28 10Zm-46 17-34 13-7 15 12-9 22-4Zm53-1 29 15 10 13 0-12-17-12Z"/>
    <path fill="#70b8a0" d="m42 45 52 13 21 15 17 18-36-20-20-11Zm225-1-48 18-34 27 22-24 37-15ZM87 75l40 23-27-11Zm140 4-34 19 28-10Z"/>
    <path d="m68 54 28 14 11 17m122-26-24 15-6 12m-84 30-14 9m109 0-17-10" stroke="#b4e5bb" strokeWidth="1.2" fill="none"/>
    <path fill="#244943" d="m147 85 12-11 13 5 10 11-12 15-8 22-7 23-6-5 1-21-9-23Z"/>
    <path fill="#8bc3a4" d="m147 88 12-8 13 4 6 8-8 9-16 1-9-7Zm5 18 10 1-5 20-4 13 1-17Z"/>
    <path fill="#cbecc0" d="m154 87 7-3 6 2-4 5-7 1Zm16 4 5-2-2 6-5 2Z"/>
    <path d="m153 86-7-11-9-3m32 10 11-11 11-4m-34 63-14 15m17-16 3 13" fill="none" stroke="#7ab5a4" strokeWidth="2" strokeLinecap="round"/>
  </>
}

function Sporeveil({ foilSurfaceId }: IllustrationProps) {
  return <>
    <path d="M142 87c1 24-1 31-20 37l-26 13m61-51 9 29 23 12 27 3m-56-40-7 33 11 26m-27-51-14 12-42 6-13 11m111-29 18 14 36 4 12 9" fill="none" stroke="#62507d" strokeWidth="8" strokeLinecap="round"/>
    <path d="M142 83c2 24-5 29-19 36l-27 14m61-53 10 31 24 13 24 3m-55-39-5 34 9 24m-26-51-17 13-39 5-12 10m109-28 19 15 34 3 12 9" fill="none" stroke="#9a7cb0" strokeWidth="2.5" strokeLinecap="round"/>
    <path fill="#4a385e" d="M76 84c15-26 51-49 77-49 31-2 66 16 83 46-17 4-24 14-44 13-15-1-23 8-39 7-20 0-24-9-45-8-13 0-23-4-32-9Z"/>
    <path id={foilSurfaceId} fill="#9e70aa" d="M76 82c13-23 48-49 77-48 31-1 68 20 83 46-16-4-27-1-44-1-16 0-29 10-47 6-21-5-43-4-69-3Z"/>
    <path fill="#bc8abf" d="M98 66c14-13 35-27 56-27 19 0 41 8 57 21-26-12-38-10-51-10-19 1-39 6-62 16Z"/>
    <path fill="#dfb3d3" d="m149 47 7-3 9 3-4 3-13 2Zm-27 12 5-5 10-1-1 4-7 4Zm63-2 6-1 8 3-1 3-9-1Zm-78 12 6-5 7 1-3 4-8 2Zm92 3 8-3 9 4-3 3-11-1Zm-52-2 9-6 11 4-1 4-12 1Z"/>
    <path fill="none" stroke="#bd9bc2" strokeWidth="1.5" d="M88 84q29 1 64 11T225 84m-115 0 25 9m33-3 20-8m-38 7 16 9"/>
    <path fill="#e1c0de" d="m139 96 7 1-3 5-4-2Zm24 2 6-1-2 4-5 1Z"/>
    <g fill="#c79cca"><circle cx="69" cy="58" r="2"/><circle cx="231" cy="53" r="2"/><circle cx="81" cy="100" r="2"/><circle cx="222" cy="105" r="2.5"/><circle cx="117" cy="43" r="2"/><circle cx="250" cy="70" r="1.5"/></g>
  </>
}

function Cinderjaw() {
  return <>
    <path fill="#392a22" d="m44 125 15-26 24-19 25-18 40-6 34 8 21 18 37 10 18 17-11 20-44 3-10 15-24 1-9-13-48 1-11 12-24-1-8-10-19 1Z"/>
    <path fill="#875237" d="m55 111 27-27 21-4 12-15 33-5 24 6 16 17-10 17-31 10-18 16-38-1-14 3-23 1Zm122 17 26-15 5 13-16 17-18 1Zm-99-1 27-4 2 10-14 10-16-2Z"/>
    <path fill="#b17649" d="m80 94 12-16 27-18 28-4 24 10-9 13-25 3-18 15-27 8Zm77-9 18-13 16 4 22 17-18 8-20 1Z"/>
    <path fill="#ce915c" d="m104 76 20-13 24-4 10 5-24 5-17 10Zm79 2 13 3 12 9-14-3-15 3Z"/>
    <path fill="#a46342" d="m199 96 24-5 18 6 15 13-11 16-40 1-12-10Z"/>
    <path fill="#5b3528" d="m191 113 31 5 30-7-8 12-22 5-24-4Z"/>
    <path fill="#f3bd76" d="m224 102 9-1 5 4-11 2Zm16 16 7-3-4 7Zm-18 3 6-1-3 6Z"/>
    <path fill="none" stroke="#573727" strokeWidth="2" d="m89 94 19 9 23-5 14-14m-79 32 18-6 14 8m68-12 11 8 14-3"/>
  </>
}

function Needlewing() {
  return <>
    <path fill="#234941" d="m147 85-24-19-60-20-42-20 26 28 62 32 28 12-31 5-54 18-24 14 54-5 58-19 14-9 20 9 46 12 51 9-31-19-54-16-18-1 27-12 50-32 31-23-44 15-54 26-19 16Z"/>
    <path fill="#4a8f79" d="m136 87-22-17-46-17-31-17 20 17 46 25 27 12Zm33 1 32-19 42-20 17-11-18 17-46 29-20 9Zm-32 16-28 4-58 20 39-5 33-10Zm36 0 46 13 37 10-19-12-47-13Z"/>
    <path fill="#8bc2a0" d="m41 39 61 29 26 16-43-19Zm214 3-44 27-24 13 23-18ZM54 128l67-19-31 11Zm132-21 59 16-30-13Z"/>
    <path fill="#2c5c50" d="m144 89 6-14 8-7 11 9 1 13-7 14-7 43-6 10-3-18 2-36Z"/>
    <path fill="#9ac8a7" d="m149 88 4-11 7-4 7 11-6 12-10 1Zm4 15 7-2-5 40-4 9Z"/>
    <path fill="#d0edbd" d="m153 80 4-2 2 6-5 3Zm9 4 3-4 1 7-4 2Z"/>
    <path fill="none" stroke="#84bd9e" strokeWidth="1.5" strokeLinecap="round" d="m151 80-9-13-8-8m28 17 11-13 9-4m-70 51 16-3m56-33 10-5"/>
  </>
}

function Duskcap() {
  return <>
    <path fill="none" stroke="#544264" strokeWidth="8" strokeLinecap="round" d="M109 88q10 29-9 40l-27 10m64-53q-5 30 8 44l-9 15m30-74q-5 46 22 58l27 9m-19-39q-2 19 24 23l24 9m-124-27-33 11-22-5"/>
    <path fill="none" stroke="#8c729e" strokeWidth="2" strokeLinecap="round" d="M108 88q10 29-9 38l-27 10m64-50q-5 28 8 42l-9 14m30-72q-5 45 21 56l28 9m-20-38q-2 19 24 23l25 9"/>
    <path fill="#4c3a5e" d="M69 94q15-24 39-26 22 1 30 25-19 12-40 8Zm46-20q14-34 46-38 32 3 45 37-19 14-44 13-25 2-47-12Zm54 20q10-21 29-22 25-1 36 21-15 14-31 11-19 3-34-10Z"/>
    <path fill="#92669f" d="M69 92q15-24 37-25 25 1 32 25-25-3-39 1-16 3-30-1Zm46-20q13-34 45-37 33 2 46 35-22-4-43 3-20 5-48-1Zm54 21q9-22 29-22 25 0 36 21-15-3-33 2-17 4-32-1Z"/>
    <path fill="#bf90bd" d="M132 56q16-14 29-14 17 0 29 14-15-7-28-6-14-1-30 6ZM82 83q13-12 28-12 11 3 17 12-25-11-45 0Zm97 1q8-10 21-10 13 0 23 10-21-9-44 0Z"/>
    <path fill="#e2bad4" d="m152 54 6-3 7 2-4 4Zm21 10 6-3 6 1-2 3Zm-73 16 5-3 6 2-4 3Zm96 5 5-3 6 2-4 3Zm-55-6 5 2-2 3Zm16 1 5-1-1 4Z"/>
    <g fill="#c69ac5"><circle cx="87" cy="67" r="1.8"/><circle cx="203" cy="53" r="1.8"/><circle cx="224" cy="70" r="1.4"/><circle cx="153" cy="29" r="1.6"/></g>
  </>
}

function Cairnback() {
  return <>
    <path fill="#382a23" d="m43 105 19-16 21 3 12-25 23-22 41-9 44 14 21 24 11 22 17-3 15 13-9 17-21 2-17-10-13 12 9 14-13 4-24-17-24 4-6 13-17-1-8-17-19-5-17 16-17-2 7-16-16-4-16 9-18-8Z"/>
    <path fill="#925638" d="m85 100 13-30 23-20 37-9 40 14 22 24 7 22-33 20-48 5-43-13Z"/>
    <path fill="#ba7b50" d="m99 70 23-20 36-9 19 8-24 14-32 6-20 17Zm16 16 32-19 35-5 23 14-14 17-33 8-40 1Zm67-33 17 4 19 21-10-4-15-13Z"/>
    <path fill="#e1a56a" d="m119 55 27-9 11 2-20 8-21 6Zm39 17 24-5 14 9-15-2-29 5-18 10Zm-53 28 23 7 30 1-24 5-23-4Z"/>
    <path fill="#ac6948" d="m43 105 21-12 17 5 5 13-22 8-16-5 12-4Zm191-3 17-5 10 8-3 10-19 3-13-7 12-3Z"/>
    <path fill="none" stroke="#573727" strokeWidth="2" d="m95 87 15 6 6 12m34-43 9 6m39 24-8 12-29 8m-7 12 26-4 21-11"/>
    <path fill="#f3c881" d="m94 109 10 1-2 5-7-2Zm123-3 5-5 2 4-3 4Z"/>
  </>
}

function Glinttail() {
  return <>
    <path fill="#24453d" d="M37 134l27-19 18-21 27-14 31 1 36 15 21-6 25-16 17-22-9-13-24-1-16 10-8-4 13-17 33-4 23 12 7 19-12 24-20 20-29 18-28 3-17-4 6 17 23 6-7 6-22-4-18-20-20 1-18 20-23 3 10-11 13-6 9-15-25 1-17 20-27 4Z"/>
    <path fill="#4e8c72" d="m66 115 18-20 26-12 23 2-13 15-24 10-20 12Zm66-15 12-14 33 14 22-6 14 5-25 15-27 2-28-6Zm86-12 23-17 13-19-5 18-13 15-12 8Z"/>
    <path fill="#65a98b" d="m229 78 13-19 5-13-9-10-16-5-24 3 28-8 22 11 7 17-10 15Z"/>
    <path fill="#afd9ac" d="m195 35-11 11-2 8-5-6 7-12 10-5Zm-99 61 14-8 14 1-8 7-15 4Zm49-4 20 7 8 8-17-3-15-7Z"/>
    <path fill="#254740" d="m57 117 21-2-8 10-16 10-19 2 10-11Zm55 0 13 3-14 19-21 3 7-8 9-4Zm47 0 14 0 6 14 22 7-7 5-23-3Z"/>
    <path fill="#d2edb4" d="m76 104 8-7 3 4-5 5Z"/>
    <path fill="none" stroke="#376754" strokeWidth="2" d="m92 107 11-6 14-1m59 5 14 2 13-5m35-28 5-8m3-26-8-6"/>
  </>
}

function Silkmender() {
  return <>
    <path fill="#4c3a5b" d="M72 119c-5-19 15-24 41-27-7-20 6-47 34-56 34-10 58 7 59 32 19 4 33 16 33 31-2 20-27 30-58 26-24 16-64 17-94 6Z"/>
    <path fill="#936c9f" d="M78 116c3-10 23-17 42-19 15-3 34 3 39 15 3 7-1 14-12 18-28 9-65 0-69-14Zm81-12c12-17 33-29 49-31 16 4 27 14 27 25-1 14-24 24-53 22-9-1-18-8-23-16Z"/>
    <path fill="#a87caf" d="M118 89c-5-19 7-42 32-50 26-8 50 5 51 24-11 7-22 11-35 22-10 8-27 12-48 4Z"/>
    <path fill="#d6aacf" d="M128 64c12-17 39-27 56-17-17-2-39 3-56 17Zm17 15c18-16 35-16 51-19-14 7-32 8-46 22Zm42 20c13-12 30-15 39-9-15-2-27 4-39 9ZM85 114c15-10 39-15 58-7-17-3-40 1-58 7Z"/>
    <path fill="none" stroke="#be92bf" strokeWidth="2" strokeLinecap="round" d="M145 39q-8-17-25-18m47 15q12-19 30-17M104 129q-8 10-28 13m58-10q-11 13-27 16m99-26q10 10 26 12m-47-9q2 15 23 19"/>
    <path fill="#f0cce3" d="m147 90 8-2-2 5-6 1Zm17-7 7-4-1 6-5 3Z"/>
    <g fill="#c999c7"><circle cx="92" cy="74" r="2"/><circle cx="222" cy="64" r="2"/><circle cx="111" cy="52" r="1.5"/><circle cx="249" cy="107" r="1.5"/></g>
  </>
}

function Monolith({ foilSurfaceId }: IllustrationProps) {
  return <>
    <path fill="#392923" d="m43 134 14-37 23-15 15-39 28-16 30 9 20-19 28 11 12 41 23 9 17 23-4 23-20 8-16-13-16 7-4 18-23 2-8-24-20-2-8 27-27-1-4-30-14 3-10 23-26 1Z"/>
    <path id={foilSurfaceId} fill="#935036" d="m72 92 19-14 11-34 21-12 24 11-8 42-32 13-4 9-39 15Zm71-6 11-39 20-24 24 9 12 39-18 24-29 18-24-7Zm57 11 16-21 23 9 11 17-8 17-20 3-12-10-20 3Z"/>
    <path fill="#bf7a4e" d="m101 51 22-14 16 7-15 14-23 19Zm58-4 17-21 19 8-6 21-23 30-20 11Zm54 40 9-5 15 6 7 12-16 4-19-5Z"/>
    <path fill="#dd9b62" d="m108 51 14-11 10 5-13 6-15 12Zm58-8 12-14 12 5-10 5-16 16Zm47 54 12-5 13 6-14 4Z"/>
    <path fill="#75432e" d="m48 134 19-10 23-5-10 23-24 1Zm63-19 11-9 18 2-7 33-20 1Zm53 7 17-15 16 10-7 24-17 1Z"/>
    <path fill="none" stroke="#4c3025" strokeWidth="2" d="m100 80 13 3 15-9m43-7 15-8 9-17m-36 59 14 1 24-16m15 19 10 6 18-5"/>
    <path fill="#ffca7b" d="m228 108 11-4-2 6-7 1Z"/>
  </>
}

function Glasslance({ foilSurfaceId }: IllustrationProps) {
  return <>
    <path fill="#204039" d="m131 96-33-10-46-36-16-25 37 10 48 30 25 25 22-14 17-6 2 11-12 20-19 13 4 12-14 20-5-15-7-11-29 7-52 4-22-10 39-16 40-6Zm45-12 16-23 32-25 37-13-13 24-39 29-20 11 16-3 40 5 23 15-32 5-38-4-26-9Z"/>
    <path id={foilSurfaceId} fill="#467e6d" d="m43 30 55 25 40 38-42-19Zm-3 91 45-15 47-5-26 13-45 12Zm149-45 33-33 31-15-25 30-25 15Zm12 13 42 5 15 9-36-1-31-9Z"/>
    <path fill="#77b49c" d="m49 34 45 21 29 24-35-20Zm10 87 52-14-23 10-29 7ZM248 33l-19 21-25 15 19-17Zm-29 60 24 4 10 5-27-3Z"/>
    <path fill="#356452" d="m136 100 15-11 12-10 20-7 0 10-12 16-18 12-6 19-2 14-7-21Z"/>
    <path fill="#a2cbb0" d="m141 101 14-9 12-12 11-4-10 13-16 9-7 12Zm1 16 8-7-5 20Z"/>
    <path fill="#d8f0be" d="m172 81 8-5-2 6-7 3Z"/>
    <path fill="none" stroke="#a8cfb6" strokeWidth="1.2" d="m73 48 13 14 28 17m-4-6 8 14m-47 33 28-6 17-7m113-55-12 13-13 5m27 27-18-5"/>
  </>
}

function Crownloom({ foilSurfaceId }: IllustrationProps) {
  return <>
    <path fill="none" stroke="#574064" strokeWidth="8" strokeLinecap="round" d="M146 82q-6 35-29 44l-36 11m60-58q3 48 2 60l-10 9m26-63q9 21 24 32l34 19m-51-53q-2 26 21 46l6 17m-79-59q-11 26-40 28l-18 10m129-41q14 27 36 25l23 10"/>
    <path fill="#53405e" d="M88 83 66 44l22 10 28 18 4-43 24 18 11-29 15 26 25-18-2 44 47-25-19 38-30 20-36 9-40-10Z"/>
    <path id={foilSurfaceId} fill="#a170a3" d="m72 49 23 12 23 20 5-45 21 18 11-29 14 27 22-18-2 46 44-27-19 31-36 16-31 5-39-12-17-11Z"/>
    <path fill="#c994bc" d="m78 54 16 14 23 20-17-8-13-12Zm49-12 17 19 5 27-16-14Zm28-13 11 31-12 31 1-29Zm33 11-6 34-17 16 13-22Zm38 20-16 18-26 13 25-20Z"/>
    <path fill="#663f70" d="M113 88q38 15 79-2-10 17-41 19-23-3-38-17Z"/>
    <path fill="#f0bdd6" d="m137 94 9 2-3 4-6-2Zm23 3 8-2-2 5-7 1Z"/>
    <path fill="none" stroke="#ae80b1" strokeWidth="2" strokeLinecap="round" d="M127 107q-11 15-31 21l-15 9m61-31q0 26-1 34l-8 8m38-46q12 18 33 25l13 9m-45-24q5 10 17 21l4 13"/>
    <g fill="#e1a7ce"><circle cx="98" cy="40" r="2"/><circle cx="208" cy="39" r="2"/><circle cx="234" cy="85" r="1.5"/><circle cx="70" cy="90" r="1.5"/><circle cx="163" cy="17" r="1.5"/></g>
  </>
}

function Sunvault({ foilSurfaceId }: IllustrationProps) {
  return <>
    <path fill="#3c2a23" d="m29 115 34-17 33-14 11-27 21-14 6-16 19 10 16-11 24 15 13 22 17-11 11 4 13-16 10 5-7 18 17 10-9 22-27 10-23-8-16 10-18 25-32 10-8-5 20-12 11-20-26-5-27 24-37 14-7-7 29-19 8-16-20 1-28 15-28 3Z"/>
    <path id={foilSurfaceId} fill="#9e593a" d="m65 103 34-16 13-27 28-14 30-15 18 13 15 22-16 23-25 11-27-4-26 20-31 16 17-17 8-17-24 0Zm142-31 19-16 12 4 8-11 3 12 12 13-8 15-23 9-22-9Z"/>
    <path fill="#c88656" d="m110 67 22-17 20-11 15-4 14 9-19 18-21 7-20 15-20 3Zm40 12 26-21 16-8 9 15-13 18-23 10-22-1Zm62 0 16-18 15 7 11 8-6 10-16 3Z"/>
    <path fill="#e1ab6b" d="m117 65 34-23 13-3-14 10-15 6-19 19Zm39 17 20-15 18-11-8 14-16 8-14 11Zm55 1 11-14 12-4-7 7-5 11Z"/>
    <path fill="#ba7249" d="m163 103 17-7 19-11 7 8-23 18-15 21-25 9-3-4 20-11 9-16Z"/>
    <path fill="#f3c080" d="m233 59 13-15 8-4-4 15-8 8Zm-90-22-8-10 1-11 8 8 4 12Z"/>
    <path fill="#ffe2a0" d="m237 72 9 1-3 5-7-2Z"/>
    <path fill="none" stroke="#573527" strokeWidth="2" d="m103 86 13 1 20-13m34 16 13-3 10-11m30 12 12 2 17-7m-75 21 9-3 9-10"/>
  </>
}

const illustrations = {
  emberhorn: Emberhorn, riftwing: Riftwing, sporeveil: Sporeveil,
  cinderjaw: Cinderjaw, needlewing: Needlewing, duskcap: Duskcap,
  cairnback: Cairnback, glinttail: Glinttail, silkmender: Silkmender,
  monolith: Monolith, glasslance: Glasslance, crownloom: Crownloom, sunvault: Sunvault,
} satisfies Record<SpeciesId, (props: IllustrationProps) => React.JSX.Element>

const reflectionNames = ['bloom', 'wash', 'glint'] as const

function SpecularGradient({ id, facets = false }: { id: string; facets?: boolean }) {
  const core = facets ? 'var(--foil-shine-core, #fffefd)' : '#fffefd'
  const shoulder = facets ? 'var(--foil-shine-shoulder, #fbfdff)' : '#fbfdff'
  const edge = facets ? 'var(--foil-shine-edge, #f4fbff)' : '#f4fbff'
  return (
    <radialGradient id={id}>
      <stop offset=".09" stopColor={core}/>
      <stop offset=".27" stopColor={shoulder} stopOpacity=".92"/>
      <stop offset=".52" stopColor={edge} stopOpacity=".48"/>
      <stop offset=".76" stopColor={edge} stopOpacity=".13"/>
      <stop offset="1" stopColor={edge} stopOpacity="0"/>
    </radialGradient>
  )
}

function FoilDefinitions({ surfaceId }: { surfaceId: string }) {
  const warmId = `${surfaceId}-warm`
  const coolId = `${surfaceId}-cool`
  const accentId = `${surfaceId}-accent`
  const specularId = `${surfaceId}-specular`
  return (
    <defs>
      <clipPath id={`${surfaceId}-clip`}><use href={`#${surfaceId}`}/></clipPath>
      {/* Broad colored falloffs surround smaller near-white reflections. */}
      <radialGradient id={warmId}>
        <stop offset="0" stopColor="var(--foil-inner, var(--foil-main))" stopOpacity=".89"/>
        <stop offset=".31" stopColor="var(--foil-inner, var(--foil-main))" stopOpacity=".82"/>
        <stop offset=".59" stopColor="var(--foil-main)" stopOpacity=".71"/>
        <stop offset=".82" stopColor="var(--foil-fringe, var(--foil-main))" stopOpacity=".29"/>
        <stop offset="1" stopColor="var(--foil-fringe, var(--foil-main))" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id={coolId}>
        <stop offset="0" stopColor="var(--foil-split-inner, var(--foil-split))" stopOpacity=".86"/>
        <stop offset=".34" stopColor="var(--foil-split-inner, var(--foil-split))" stopOpacity=".73"/>
        <stop offset=".59" stopColor="var(--foil-split)" stopOpacity=".62"/>
        <stop offset=".83" stopColor="var(--foil-split-fringe, var(--foil-split))" stopOpacity=".32"/>
        <stop offset="1" stopColor="var(--foil-split-fringe, var(--foil-split))" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id={accentId}>
        <stop offset="0" stopColor="var(--foil-accent)" stopOpacity=".86"/>
        <stop offset=".36" stopColor="var(--foil-accent)" stopOpacity=".79"/>
        <stop offset=".71" stopColor="var(--foil-accent)" stopOpacity=".31"/>
        <stop offset="1" stopColor="var(--foil-accent)" stopOpacity="0"/>
      </radialGradient>
      <SpecularGradient id={specularId}/>
      <SpecularGradient id={`${surfaceId}-facet-specular`} facets/>
      <g id={`${surfaceId}-bloom`} fill={`url(#${specularId})`}>
        <g id={`${surfaceId}-bloom-color`}>
          <ellipse cx="99" cy="88" rx="113" ry="67" transform="rotate(-26 99 88)" fill={`url(#${warmId})`}/>
          <ellipse cx="202" cy="108" rx="76" ry="40" transform="rotate(12 202 108)" fill={`url(#${coolId})`} opacity=".55"/>
        </g>
        <g id={`${surfaceId}-bloom-shine`}>
          <ellipse cx="114" cy="65" rx="68" ry="28" transform="rotate(-23 114 65)"/>
          <ellipse cx="215" cy="77" rx="35" ry="18" transform="rotate(-15 215 77)" opacity=".59"/>
        </g>
      </g>
      <g id={`${surfaceId}-wash`} fill={`url(#${specularId})`}>
        <g id={`${surfaceId}-wash-color`}>
          <ellipse cx="214" cy="71" rx="111" ry="69" transform="rotate(19 214 71)" fill={`url(#${coolId})`}/>
          <ellipse cx="112" cy="66" rx="88" ry="48" transform="rotate(-18 112 66)" fill={`url(#${warmId})`} opacity=".50"/>
        </g>
        <g id={`${surfaceId}-wash-shine`}>
          <ellipse cx="200" cy="59" rx="67" ry="30" transform="rotate(-19 200 59)"/>
          <ellipse cx="88" cy="110" rx="51" ry="22" transform="rotate(-17 88 110)" opacity=".74"/>
        </g>
      </g>
      <g id={`${surfaceId}-glint`} fill={`url(#${specularId})`}>
        <g id={`${surfaceId}-glint-color`}>
          <ellipse cx="147" cy="66" rx="67" ry="46" transform="rotate(-30 147 66)" fill={`url(#${accentId})`}/>
          <ellipse cx="232" cy="105" rx="53" ry="31" transform="rotate(-23 232 105)" fill={`url(#${warmId})`} opacity=".82"/>
        </g>
        <g id={`${surfaceId}-glint-shine`}>
          <ellipse cx="154" cy="60" rx="51" ry="23" transform="rotate(-15 154 60)"/>
          <ellipse cx="229" cy="96" rx="43" ry="22" transform="rotate(13 229 96)"/>
        </g>
      </g>
    </defs>
  )
}

function FoilReflection({ surfaceId, facets = false }: { surfaceId: string; facets?: boolean }) {
  return (
    <g className="specimen-foil" clipPath={facets ? `url(#${surfaceId}-clip)` : undefined}>
      {reflectionNames.map(name => facets
        ? <g key={name} className={`foil-${name}`}>
          <use href={`#${surfaceId}-${name}-color`} opacity=".54"/>
          <use href={`#${surfaceId}-${name}-shine`} fill={`url(#${surfaceId}-facet-specular)`}/>
        </g>
        : <use key={name} className={`foil-${name}`} href={`#${surfaceId}-${name}`}/>
      )}
    </g>
  )
}

function SpecimenArt({ id, foilSurfaceId }: { id: SpeciesId; foilSurfaceId?: string }) {
  const artId = useId()
  const Illustration = illustrations[id]
  return (
    <svg viewBox="0 0 300 160" aria-hidden="true" className="specimen-art size-auto">
      <defs>
        <radialGradient id={artId}>
          <stop offset="0" stopColor="white"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="89" rx="145" ry="81" fill={`url(#${artId})`} opacity=".035"/>
      <g fill="none" stroke="currentColor" opacity=".17" strokeWidth=".7">
        <circle cx="150" cy="81" r="62" strokeDasharray="2 4"/>
        <circle cx="150" cy="81" r="52"/>
        <path d="M150 12v15m0 108v14M76 81h17m113 0h17M14 24V10h14m244 0h14v14M14 135v14h14m244 0h14v-14"/>
      </g>
      <ellipse cx="151" cy="146" rx="82" ry="8" fill="#121310" opacity=".52"/>
      <Illustration foilSurfaceId={foilSurfaceId}/>
      {foilSurfaceId && <>
        <FoilDefinitions surfaceId={foilSurfaceId}/>
        <FoilReflection surfaceId={foilSurfaceId} facets/>
      </>}
    </svg>
  )
}

export function SpecimenPortrait({ id, foil = false, children }: {
  id: SpeciesId; foil?: boolean; children?: React.ReactNode
}) {
  const portraitId = useId()
  const { rarity, tone } = species[id]
  const foilSurfaceId = foil && rarity !== 'Common' ? `${portraitId}-foil-surface` : undefined
  return <span className={`specimen-portrait tone-${tone}`} data-rarity={rarity}>
    {foilSurfaceId && (
      <svg className="specimen-grid-foil" viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true">
        <FoilReflection surfaceId={foilSurfaceId}/>
      </svg>
    )}
    <SpecimenArt id={id} foilSurfaceId={foilSurfaceId}/>
    {children}
  </span>
}
