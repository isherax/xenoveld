import { useRef, useState } from 'react'
import type { RefObject } from 'react'
import { AlertDialog } from '@base-ui/react/alert-dialog'
import {
  ArrowDown, ArrowLeft, ArrowRight, AudioLines, Check, ChevronRight, CircleDot,
  Crosshair, Flag, FlaskConical, Orbit, Radar, RotateCcw, Shield, Sparkles, Swords, Users, Zap,
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { planet, species, stats } from '../content/vespera'
import { advance, attributes, level } from '../game/campaign'
import type { Campaign, Creature } from '../game/campaign'
import { startNewGame, writeSave } from '../persistence/save'
import type { Session } from '../persistence/save'
import { BattlePlayback, DeploymentBoard } from './Battlefield'
import { SpecimenPortrait } from './SpecimenArt'
import { roleIcons } from './specimenRoles'

const sections = [
  { id: 'command', label: 'Command', icon: AudioLines },
  { id: 'roster', label: 'Roster', icon: Users },
  { id: 'route', label: 'Gauntlet', icon: Orbit },
] as const
type Section = typeof sections[number]['id']

function Logo() {
  return <svg aria-hidden="true" viewBox="0 0 42 42" className="brand-icon" fill="none">
    <path d="M21 2 38 12v18L21 40 4 30V12Z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="m12 13 9 6.5 9-6.5-6 8 6 8-9-6.5-9 6.5 6-8Z" fill="currentColor"/>
    <circle cx="21" cy="21" r="2" fill="#171913"/>
  </svg>
}

function Mission({ campaign }: { campaign: Campaign }) {
  const phase = campaign.flow.phase
  const current = phase === 'draft' ? 0 : phase === 'lineup' ? 1 : 2
  const steps = ['Draft', 'Lineup', 'Battle']
  return <section className="mission" aria-label="Current expedition">
    <div>
      <div className="eyebrow location"><Orbit size={14} /> Expedition log <span>/</span> Sector 01</div>
      <h1>Vespera Protocol<span>.</span></h1>
      <p className="mission-description">Build a crew. Survive the gauntlet. Bring them home.</p>
    </div>
    <div className="mission-progress">
      <div className="progress-caption"><span>EXPEDITION SEQUENCE</span><span>RUN {String(campaign.cycle).padStart(2, '0')}</span></div>
      <ol aria-label="Expedition phases">
        {steps.map((step, index) => <li key={step} data-state={index === current ? 'current' : index < current ? 'done' : 'next'} aria-current={index === current ? 'step' : undefined}>
          <span>{index < current ? <Check size={12} /> : `0${index + 1}`}</span>{step}
        </li>)}
      </ol>
    </div>
  </section>
}

function Candidate({ creature, index, checked, onSelect }: {
  creature: Creature; index: number; checked: boolean; onSelect: () => void
}) {
  const profile = species[creature.species]
  const Role = roleIcons[profile.role]
  const values = attributes(creature)
  return (
    <label className={`candidate tone-${profile.tone}${checked ? ' selected' : ''}`}>
      <input className="sr-only" type="radio" name="candidate" checked={checked} onChange={onSelect} aria-label={`${profile.name}, ${profile.rarity} ${profile.role}${creature.foil ? ', foil' : ''}`} />
      <SpecimenPortrait id={creature.species} foil={creature.foil}>
        <span className="portrait-caption"><span>SPECIMEN / 0{index + 1}</span><span className="selection-mark">{checked && <Check size={13} strokeWidth={2.8} />}</span></span>
        <span className="portrait-coordinate" aria-hidden="true">⌖ &nbsp; VPS–0{index + 1}</span>
      </SpecimenPortrait>
      <div className="candidate-info">
        <div className="specimen-labels">
          <span className="rarity-badge" data-rarity={profile.rarity}>{profile.rarity}</span>
          {creature.foil && <span className="foil-badge"><Sparkles size={11} aria-hidden="true"/> Foil</span>}
        </div>
        <div className="candidate-name"><h3>{profile.name}</h3><span className="role"><Role size={12} />{profile.role}</span></div>
        <p className="lineage">{profile.lineage}</p>
        <dl className="stat-list">
          {stats.map((stat) => <div key={stat}><dt>{stat}</dt><dd><span className="stat-track"><span style={{ width: `${values[stat] * 10}%` }} /></span><span>{values[stat]}</span></dd></div>)}
        </dl>
        <div className="trait"><Role size={14} /><strong>{profile.trait}</strong></div>
        <p className="candidate-description">{profile.description}</p>
      </div>
    </label>
  )
}

function SectionTitle({ kicker, title, description, indicator }: {
  kicker: string; title: string; description: string; indicator?: string
}) {
  return <div className="section-title">
    <div><div className="eyebrow"><span className="indicator-dot" />{kicker}</div><h2>{title}</h2><p>{description}</p></div>
    {indicator && <span className="section-badge"><Radar size={14}/>{indicator}</span>}
  </div>
}

function Draft({ offer, picked, onSelect, onRecruit }: {
  offer: [Creature, Creature, Creature]; picked: string | null;
  onSelect: (id: string) => void; onRecruit: (id: string) => void
}) {
  const recruit = offer.find(({ id }) => id === picked) ?? offer[0]
  return <>
    <SectionTitle kicker="01 / RECRUITMENT" title="Draft your specimen" description="One Bulwark, one Striker, one Support. Which does your crew need?" indicator="3 CANDIDATES DETECTED" />
    <fieldset className="draft-grid">
      <legend className="sr-only">Select one candidate to recruit</legend>
      {offer.map((creature, index) => <Candidate key={creature.id} creature={creature} index={index} checked={creature.id === recruit.id} onSelect={() => onSelect(creature.id)} />)}
    </fieldset>
    <div className="action-strip">
      <div className="action-note"><span className="action-icon"><FlaskConical size={18}/></span><div><strong>One pick per draft</strong><p>Every draft includes a Rare or Epic. A foil finish is cosmetic.</p></div></div>
      <Button className="command-button" onClick={() => onRecruit(recruit.id)}>Recruit {species[recruit.species].name}<ArrowRight size={17} /></Button>
    </div>
  </>
}

function UnitRow({ creature, tag }: { creature: Creature; tag?: string }) {
  const profile = species[creature.species]
  const power = attributes(creature)
  return <div className={`unit-row tone-${profile.tone}`}>
    <SpecimenPortrait id={creature.species} foil={creature.foil}/>
    <div className="unit-name"><strong>{profile.name}</strong><span>{profile.rarity} {profile.role}{creature.foil ? ' · Foil' : ''}</span><span>Lv. {level(creature)} · {creature.xp} XP</span></div>
    <div className="unit-stats" aria-label={`${power.Force} force, ${power.Guard} guard, ${power.Tempo} tempo`}><span><Swords size={13}/> {power.Force}</span><span><Shield size={13}/> {power.Guard}</span><span><Zap size={13}/> {power.Tempo}</span></div>
    {tag && <span className="unit-tag">{tag}</span>}
  </div>
}

function Lineup({ campaign, onAction }: { campaign: Campaign; onAction: (action: Parameters<typeof advance>[1]) => void }) {
  return <>
    <SectionTitle kicker="02 / DEPLOYMENT" title="Set your lineup" description="Scout both opponents. Each side’s front creature takes the first hits." indicator="2 SLOTS FILLED" />
    <DeploymentBoard campaign={campaign} onAction={onAction}/>
  </>
}

function Report({ campaign, round, onRound, onContinue }: {
  campaign: Campaign; round: number; onRound: (round: number) => void; onContinue: () => void
}) {
  if (campaign.flow.phase !== 'report') return null
  const report = campaign.flow.report
  const { won, rounds, survivors, xp, replay } = report
  const last = campaign.encounter === 1
  const outcome = <SectionTitle kicker="03 / FIELD REPORT" title={won ? (last ? 'Gauntlet cleared' : 'Encounter won') : 'Crew repelled'} description={won ? `${planet.encounters[campaign.encounter].name} is secure.` : 'Field experience is banked. Adjust the lineup and try again.'} indicator={won ? 'VICTORY' : 'RETRY AVAILABLE'} />
  const complete = !replay || round === rounds.length
  return <>
    {replay ? <>
      <SectionTitle kicker="03 / BATTLE PLAYBACK" title={planet.encounters[campaign.encounter].name} description="Advance round by round to see hits, healing, and who’s still standing." />
      <BattlePlayback report={{ ...report, replay }} round={round} onRound={onRound}/>
    </> : <>
      {outcome}
      <div className="panel battle-log">
        <div className="eyebrow"><AudioLines size={15}/> Combat telemetry <span>{rounds.length} ROUNDS</span></div>
        {rounds.map((events, index) => <details key={index} open={index === 0}>
          <summary>Round {String(index + 1).padStart(2, '0')} <ArrowDown size={13}/></summary>
          <ul>{events.map((event, eventIndex) => <li key={eventIndex} className={event.startsWith('Crew') ? 'crew-event' : undefined}>{event}</li>)}</ul>
        </details>)}
      </div>
    </>}
    {complete && <div className="battle-outcome">
      {replay && outcome}
      <div className="panel encounter-panel">
        <span className="eyebrow"><Flag size={15}/> Field rewards</span>
        <h3>+{xp} XP</h3>
        <p>Per deployed creature. {survivors} of 2 standing at the end of battle; all recruits recover before their next deployment.</p>
        <div className="report-roster">{campaign.lineup.map((id) => <UnitRow key={id} creature={campaign.roster.find((creature) => creature.id === id)!} />)}</div>
      </div>
      <div className="action-strip">
        <div className="action-note"><span className="action-icon"><Flag size={18}/></span><div><strong>{won && last ? 'Recruitment unlocked' : 'Experience recorded'}</strong><p>{won && last ? 'A fresh draft is ready. Your roster carries into the next run.' : 'XP and campaign progress are updated together.'}</p></div></div>
        <Button className="command-button" onClick={onContinue}>{won ? (last ? 'Open next draft' : 'Next encounter') : 'Adjust lineup'}<ArrowRight size={17}/></Button>
      </div>
    </div>}
  </>
}

function Roster({ campaign }: { campaign: Campaign }) {
  return <>
    <SectionTitle kicker="CREW / MANIFEST" title="Expedition roster" description="Growth determines how quickly a creature improves as it earns levels." indicator={`${campaign.roster.length} RECRUITS`} />
    <div className="panel roster-list">{campaign.roster.map((creature) => <UnitRow key={creature.id} creature={creature} tag={campaign.lineup[0] === creature.id ? 'FRONT' : campaign.lineup[1] === creature.id ? 'REAR' : 'RESERVE'} />)}</div>
  </>
}

function Route({ campaign }: { campaign: Campaign }) {
  return <>
    <SectionTitle kicker="NAVIGATION / SECTOR 01" title={`${planet.name} gauntlet`} description={`${planet.biome} · Clear both encounters to earn another draft.`} />
    <div className="route-list">{planet.encounters.map((encounter, index) => {
      const cleared = index < campaign.encounter || (index === campaign.encounter && campaign.flow.phase === 'report' && campaign.flow.report.won)
      const current = index === campaign.encounter
      return <div key={encounter.name} className="panel encounter-panel"><span className="eyebrow"><Crosshair size={15}/> 0{index + 1} / {encounter.rank}</span><h3>{encounter.name}</h3><p>{encounter.description}</p><span className="unit-tag">{cleared ? 'CLEARED' : current ? 'CURRENT' : 'UPCOMING'}</span></div>
    })}</div>
  </>
}

function NewGame({ board, onStart }: { board: RefObject<HTMLDivElement | null>; onStart: () => void }) {
  const cancel = useRef<HTMLButtonElement>(null)
  const confirmed = useRef(false)
  return <AlertDialog.Root
    onOpenChange={(open) => { if (open) confirmed.current = false }}
    onOpenChangeComplete={(open) => { if (!open && confirmed.current) board.current?.focus() }}
  >
    <AlertDialog.Trigger render={<Button variant="outline" className="new-game-button"/>}><RotateCcw size={14}/> New game</AlertDialog.Trigger>
    <AlertDialog.Portal>
      <AlertDialog.Backdrop className="restart-backdrop"/>
      <AlertDialog.Popup className="restart-dialog" initialFocus={cancel} finalFocus={() => !confirmed.current}>
        <AlertDialog.Title>Start a new game?</AlertDialog.Title>
        <AlertDialog.Description>This replaces your current expedition and its roster in this browser. The new game begins with a fresh draft.</AlertDialog.Description>
        <div className="restart-actions">
          <AlertDialog.Close render={<Button ref={cancel} variant="outline"/>}>Cancel</AlertDialog.Close>
          <AlertDialog.Close render={<Button variant="destructive" onClick={() => {
            confirmed.current = true
            onStart()
          }}/>}>Start new game</AlertDialog.Close>
        </div>
      </AlertDialog.Popup>
    </AlertDialog.Portal>
  </AlertDialog.Root>
}

export default function Console({ initialSession }: { initialSession: Session }) {
  const [{ campaign, save }, setSession] = useState(initialSession)
  const [section, setSection] = useState<Section>('command')
  const [picked, setPicked] = useState<string | null>(null)
  const [round, setRound] = useState(() => campaign.flow.phase === 'report' ? campaign.flow.report.rounds.length : 0)
  const board = useRef<HTMLDivElement>(null)
  function apply(action: Parameters<typeof advance>[1]) {
    const updated = advance(campaign, action)
    if (updated === campaign) return
    setSession({ campaign: updated, save: save === 'invalid' ? save : writeSave(updated) })
    if (action.type === 'battle') setRound(0)
    if (updated.flow.phase === 'draft') setPicked(null)
    if (action.type !== 'lineup') board.current?.focus()
  }
  function restart() {
    setSession(startNewGame())
    setSection('command')
    setPicked(null)
    setRound(0)
  }
  const flow = campaign.flow
  return <div className="console-shell">
    <header className="topbar">
      <div className="topbar-inner">
        <a href="#command" className="brand" onClick={(event) => { event.preventDefault(); setSection('command') }} aria-label="Xenoveld command">
          <Logo /><span><strong>XENOVELD</strong><small>EXPEDITION CONSOLE</small></span>
        </a>
        <nav className="top-nav" aria-label="Console">
          {sections.map(({ id, label, icon: Icon }) => <Button key={id} variant="ghost" className="nav-button" aria-current={section === id ? 'page' : undefined} onClick={() => setSection(id)}><Icon size={16}/> {label}</Button>)}
        </nav>
        <NewGame board={board} onStart={restart}/>
      </div>
    </header>
    <main className="shell-width">
      <Mission campaign={campaign} />
      <div ref={board} className="operations-board" tabIndex={-1}>
        {save !== 'ready' && <div className="save-notice" role="status">
          {save === 'invalid' ? <>The existing save can't be read. This run is temporary unless you replace it. <Button variant="outline" onClick={() => setSession({ campaign, save: writeSave(campaign) })}>Replace save</Button></> : 'Browser storage is unavailable. Progress may be lost when you reload.'}
        </div>}
        {section === 'command' && (flow.phase === 'draft'
          ? <Draft offer={flow.offer} picked={picked} onSelect={setPicked} onRecruit={(id) => apply({ type: 'draft', id })} />
          : flow.phase === 'lineup' ? <Lineup campaign={campaign} onAction={apply} />
          : <Report campaign={campaign} round={round} onRound={setRound} onContinue={() => apply({ type: 'continue' })} />)}
        {section === 'roster' && <Roster campaign={campaign} />}
        {section === 'route' && <Route campaign={campaign} />}
        {section !== 'command' && <Button variant="ghost" className="return-button" onClick={() => setSection('command')}><ArrowLeft size={15}/> Back to command</Button>}
      </div>
    </main>
    <footer className="shell-width footer"><span><CircleDot size={13}/> XENOVELD FIELD OPERATIONS</span><span>VESPERA <ChevronRight size={12}/> {save === 'ready' ? 'LOCAL CAMPAIGN' : 'UNSAVED CAMPAIGN'}</span></footer>
  </div>
}
