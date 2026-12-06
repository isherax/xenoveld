import { useId } from 'react'
import { species } from '../content/vespera'
import type { SpeciesId } from '../content/vespera'

function Emberhorn() {
  return <>
    <path fill="#34251d" d="m43 129 20-30 30-10 22-21 45-7 32 9 23 22 17-8 9 10-5 20-20 12-29 1-7 19-16 5-13-3-7-26-22 8-11 20-20 2-7-9 5-26-17-1-16 16Z"/>
    <path fill="#9d4f32" d="m55 112 32-19 20 2 17-24 34-7 16 22-19 19-29 3-24 11-27-10-25 16Zm94 10 12-15 17-2 12 13-13 12-3 15-12 2Zm-52-6 19 6-10 22-15 3-5-7Z"/>
    <path fill="#c7784b" d="m120 72 22-17 19-2 15 13-12 19-27 4-16-5Zm49 17 20-17 23 17 0 16-16 11-23-11Zm-80 8 15-13 21 3-3 15-20 10Z"/>
    <path fill="#e69f61" d="m134 63 18-7 11 8-18 6-17 12Zm49 24 11-10 15 14-7 1-8-6Zm-87 9 11-7 9 3-13 5Z"/>
    <path fill="#e9b470" d="m208 96 10-13 4-15 6 6 3 12-9 18Zm13 13 14-9 10-16 5 1-2 14-13 15Zm-63-47 10-16 2-12 7 11-1 16-9 11Zm-28 4 3-14 8-9 1 11-5 12Z"/>
    <path fill="#593021" d="m190 109 23-6 10 8-8 12-16 1-11-7Zm-82-9 9 4-11 7-16 2Zm39-11 17-4-7 13-18 6Z"/>
    <path fill="#ffdb83" d="m207 104 8-2-2 4-5 1Z"/>
    <path d="m118 80 10 11 13 3m40-10-9 15 19 9m-41 19 12 4 13-4m-85 11 14 2" fill="none" stroke="#43291e" strokeWidth="2"/>
  </>
}

function Riftwing() {
  return <>
    <path fill="#204742" d="m139 92-24-26-56-26-34 2 15 14 31 16 12 19 40 14-31 16-6 25 19-11 28-7 13-20 18 2 20 17 28 3 19 15-8-24-30-19 30-11 19-28 29-19-33-2-54 21-27 27-9-5Z"/>
    <path fill="#42877a" d="m135 92-24-23-48-20-26-4 18 11 27 14 10 13 35 17Zm44 1 25-27 42-16 22-5-23 15-15 18-16 12-28 10Zm-46 17-34 13-7 15 12-9 22-4Zm53-1 29 15 10 13 0-12-17-12Z"/>
    <path fill="#70b8a0" d="m42 45 52 13 21 15 17 18-36-20-20-11Zm225-1-48 18-34 27 22-24 37-15ZM87 75l40 23-27-11Zm140 4-34 19 28-10Z"/>
    <path d="m68 54 28 14 11 17m122-26-24 15-6 12m-84 30-14 9m109 0-17-10" stroke="#b4e5bb" strokeWidth="1.2" fill="none"/>
    <path fill="#244943" d="m147 85 12-11 13 5 10 11-12 15-8 22-7 23-6-5 1-21-9-23Z"/>
    <path fill="#8bc3a4" d="m147 88 12-8 13 4 6 8-8 9-16 1-9-7Zm5 18 10 1-5 20-4 13 1-17Z"/>
    <path fill="#cbecc0" d="m154 87 7-3 6 2-4 5-7 1Zm16 4 5-2-2 6-5 2Z"/>
    <path d="m153 86-7-11-9-3m32 10 11-11 11-4m-34 63-14 15m17-16 3 13" fill="none" stroke="#7ab5a4" strokeWidth="2" strokeLinecap="round"/>
  </>
}

function Sporeveil() {
  return <>
    <path d="M142 87c1 24-1 31-20 37l-26 13m61-51 9 29 23 12 27 3m-56-40-7 33 11 26m-27-51-14 12-42 6-13 11m111-29 18 14 36 4 12 9" fill="none" stroke="#62507d" strokeWidth="8" strokeLinecap="round"/>
    <path d="M142 83c2 24-5 29-19 36l-27 14m61-53 10 31 24 13 24 3m-55-39-5 34 9 24m-26-51-17 13-39 5-12 10m109-28 19 15 34 3 12 9" fill="none" stroke="#9a7cb0" strokeWidth="2.5" strokeLinecap="round"/>
    <path fill="#4a385e" d="M76 84c15-26 51-49 77-49 31-2 66 16 83 46-17 4-24 14-44 13-15-1-23 8-39 7-20 0-24-9-45-8-13 0-23-4-32-9Z"/>
    <path fill="#9e70aa" d="M76 82c13-23 48-49 77-48 31-1 68 20 83 46-16-4-27-1-44-1-16 0-29 10-47 6-21-5-43-4-69-3Z"/>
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

const illustrations = {
  emberhorn: Emberhorn, riftwing: Riftwing, sporeveil: Sporeveil,
  cinderjaw: Cinderjaw, needlewing: Needlewing, duskcap: Duskcap,
} satisfies Record<SpeciesId, () => React.JSX.Element>

export function SpecimenArt({ id }: { id: SpeciesId }) {
  const maskId = useId()
  const Illustration = illustrations[id]
  return (
    <svg viewBox="0 0 300 160" aria-hidden="true" className="specimen-art size-auto">
      <defs>
        <radialGradient id={maskId}>
          <stop offset="0" stopColor="white"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="89" rx="145" ry="81" fill={`url(#${maskId})`} opacity=".035"/>
      <g fill="none" stroke="currentColor" opacity=".17" strokeWidth=".7">
        <circle cx="150" cy="81" r="62" strokeDasharray="2 4"/>
        <circle cx="150" cy="81" r="52"/>
        <path d="M150 12v15m0 108v14M76 81h17m113 0h17M14 24V10h14m244 0h14v14M14 135v14h14m244 0h14v-14"/>
      </g>
      <ellipse cx="151" cy="146" rx="82" ry="8" fill="#121310" opacity=".52"/>
      <Illustration/>
    </svg>
  )
}

export function SpecimenPortrait({ id, children }: { id: SpeciesId; children?: React.ReactNode }) {
  return <span className={`specimen-portrait tone-${species[id].tone}`}>
    <SpecimenArt id={id} />
    {children}
  </span>
}
