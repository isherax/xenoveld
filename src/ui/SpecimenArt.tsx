import { useId } from 'react'

type Art = 'horn' | 'wing' | 'bloom'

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

const illustrations = { horn: Emberhorn, wing: Riftwing, bloom: Sporeveil }

export function SpecimenArt({ art }: { art: Art }) {
  const maskId = useId()
  const Illustration = illustrations[art]
  return (
    <svg viewBox="0 0 300 160" aria-hidden="true" className="specimen-art">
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
