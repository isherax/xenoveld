import { useState } from 'react'
import { ArrowLeft, ArrowRight, AudioLines, Check, Crosshair, FastForward, Shield, Swords, Users, Zap } from 'lucide-react'
import { Button } from '../components/ui/button'
import { planet, species } from '../content/vespera'
import { attributes, deploymentFor, level, maxHealth, openingOrders } from '../game/campaign'
import type { Action, BattleReport, Campaign, Creature } from '../game/campaign'
import { SpecimenPortrait } from './SpecimenArt'
import { roleIcons } from './specimenRoles'
import './battlefield.css'

type Order = keyof typeof openingOrders
type Deployment = ReturnType<typeof deploymentFor>
type Slot = 0 | 1
type HealthFrame = NonNullable<BattleReport['replay']>['healthByRound'][number]
const positions = ['Front line', 'Rear line'] as const
const statIcons = { Force: Swords, Guard: Shield, Tempo: Zap }

function CombatantCard({ creature, slot, side, hp, previousHp, active, onPress }: {
  creature: Creature; slot: Slot; side: 'crew' | 'wild';
  hp?: number; previousHp?: number; active?: boolean; onPress?: () => void
}) {
  const profile = species[creature.species]
  const Role = roleIcons[profile.role]
  const strength = attributes(creature)
  const maximum = maxHealth(creature)
  const delta = hp !== undefined && previousHp !== undefined ? hp - previousHp : 0
  const teamLabel = side === 'crew' ? 'Crew' : 'Wild'
  const label = `${positions[slot]}: ${profile.name}, ${profile.role}${creature.foil ? ', foil' : ''}`
  const classes = `combatant-card tone-${profile.tone}${active ? ' active-slot' : ''}${hp === 0 ? ' downed' : ''}`
  return <div className={classes}>
    <SpecimenPortrait id={creature.species} foil={creature.foil}>
      <span className="formation-tag"><span>{teamLabel} / {slot === 0 ? 'Front' : 'Rear'}</span>{active && <Check size={12}/>}</span>
    </SpecimenPortrait>
    <div className="combatant-details">
      <div className="combatant-name"><strong>{profile.name}</strong><span>Lv. {level(creature)}</span></div>
      <div className="combatant-role"><span><Role size={13}/>{profile.role}{creature.foil ? ' · Foil' : ''}</span><span>{profile.trait}</span></div>
      {hp === undefined
        ? <dl className="combatant-stats">{Object.entries(statIcons).map(([key, Icon]) => {
          const stat = key as keyof typeof statIcons
          return <div key={stat}><dt><Icon size={13}/><span className="sr-only">{stat}</span></dt><dd>{strength[stat]}</dd></div>
        })}</dl>
        : <div className="combatant-health">
          <div>
            <span>{hp === 0 ? 'Down' : 'Health'}</span><span>{hp} / {maximum} HP</span>
          </div>
          <progress aria-label={`${teamLabel} ${label} health`} value={hp} max={maximum}/>
          <span className="hp-change" data-kind={delta < 0 ? 'damage' : 'heal'}>{delta !== 0 ? `${delta > 0 ? '+' : '−'}${Math.abs(delta)} HP` : ''}</span>
        </div>}
    </div>
    {onPress && <Button variant="ghost" className="slot-control" aria-label={`Set ${label}`} aria-pressed={active} onClick={onPress}/>}
  </div>
}

function Formation({ deployment, health, previousHealth, activeSlot, onSlot }: {
  deployment: Deployment; health?: HealthFrame; previousHealth?: HealthFrame;
  activeSlot?: Slot; onSlot?: (slot: Slot) => void
}) {
  return <div className="formation">
    {(['crew', 'wild'] as const).map((side, sideIndex) => {
      const Icon = side === 'crew' ? Users : Crosshair
      return <section className={`formation-team formation-${side}`} key={side} aria-label={side === 'crew' ? 'Your crew' : 'Opponents'}>
        <h3 className="eyebrow"><Icon size={15}/>{side === 'crew' ? 'Your crew' : 'Opponents'}</h3>
        <div className="formation-slots">{([0, 1] as const).map((slot) => {
          const index = sideIndex * 2 + slot
          return <CombatantCard key={slot} creature={deployment[index]} side={side} slot={slot}
            hp={health?.[index]} previousHp={previousHealth?.[index]}
            active={side === 'crew' && activeSlot === slot}
            onPress={side === 'crew' && onSlot ? () => onSlot(slot) : undefined}/>
        })}</div>
      </section>
    })}
  </div>
}

export function DeploymentBoard({ campaign, onAction }: { campaign: Campaign; onAction: (action: Action) => void }) {
  const [slot, setSlot] = useState<Slot>(0)
  const [order, setOrder] = useState<Order>('balanced')
  const encounter = planet.encounters[campaign.encounter]
  function deploy(id: string) {
    if (campaign.lineup[slot] === id) return
    const next: Campaign['lineup'] = [...campaign.lineup]
    const other = slot === 0 ? 1 : 0
    if (next[other] === id) next[other] = next[slot]
    next[slot] = id
    onAction({ type: 'lineup', lineup: next })
  }
  return <>
    <aside className="briefing">
      <span className="briefing-number"><Crosshair size={16}/>0{campaign.encounter + 1} / 02</span>
      <div><h3>{encounter.name}</h3><p>{encounter.description}</p></div>
      <span className="unit-tag">{encounter.rank}</span>
    </aside>
    <Formation deployment={deploymentFor(campaign)} activeSlot={slot} onSlot={setSlot}/>
    <section className="crew-selection panel" aria-label="Available crew">
      <div className="selection-heading"><h3 className="eyebrow"><Users size={15}/> Available crew</h3><span aria-live="polite">Editing: {positions[slot]}</span></div>
      <p>Pick a slot above, then choose a creature. Selecting the other deployed creature swaps their positions.</p>
      <div className="crew-choices">{campaign.roster.map((creature, index) => {
        const profile = species[creature.species]
        const position = campaign.lineup.indexOf(creature.id)
        const status = position === 0 ? 'Front' : position === 1 ? 'Rear' : 'Reserve'
        return <Button key={creature.id} variant="ghost" className={`crew-choice tone-${profile.tone}`}
          aria-label={`Choose ${profile.name} #${index + 1}${creature.foil ? ', foil' : ''}, level ${level(creature)}, ${status}`}
          aria-pressed={position === slot} onClick={() => deploy(creature.id)}>
          <SpecimenPortrait id={creature.species} foil={creature.foil}/>
          <span className="crew-choice-label"><strong>{profile.name}{creature.foil ? ' · Foil' : ''}</strong><span>{status} · Lv. {level(creature)}</span></span>
        </Button>
      })}</div>
    </section>
    <fieldset className="opening-orders panel">
      <legend className="sr-only">Opening order</legend>
      <div className="selection-heading"><h3 className="eyebrow"><Swords size={15}/> Opening order</h3><span>Applies to rounds 1–2</span></div>
      <div className="order-options">{(Object.keys(openingOrders) as Order[]).map((id) =>
        <label key={id} className="order-option">
          <input type="radio" name="opening-order" checked={order === id} onChange={() => setOrder(id)} />
          <span><strong>{openingOrders[id].name}</strong><span>{openingOrders[id].description}</span></span>
        </label>
      )}</div>
    </fieldset>
    <div className="action-strip">
      <div className="action-note"><span className="action-icon"><Swords size={18}/></span><div><strong>{campaign.attempt ? 'Rematch available' : 'Lineup ready to deploy'}</strong><p>Watch the matchup one round at a time.</p></div></div>
      <Button className="command-button" onClick={() => onAction({ type: 'battle', order })}>Start battle<ArrowRight size={17}/></Button>
    </div>
  </>
}

export function BattlePlayback({ report, round, onRound }: {
  report: BattleReport & { replay: NonNullable<BattleReport['replay']> };
  round: number; onRound: (round: number) => void
}) {
  const { replay, rounds } = report
  const finalRound = rounds.length
  const startingHealth = replay.combatants.map(maxHealth) as HealthFrame
  const hp = replay.healthByRound[round - 1] ?? startingHealth
  const previous = replay.healthByRound[round - 2] ?? startingHealth
  return <>
    <Formation deployment={replay.combatants} health={hp} previousHealth={previous}/>
    <section className="panel replay-telemetry" aria-label="Battle playback">
      <div className="selection-heading">
        <h3 className="eyebrow"><AudioLines size={15}/> Combat telemetry</h3>
        <span aria-live="polite">{round === 0 ? 'Before the first strike' : `Round ${round} of ${finalRound}`}</span>
      </div>
      {round === 0 ? <p className="replay-intro"><strong>{openingOrders[replay.order].name} opening.</strong> {openingOrders[replay.order].description} Step forward to see the first exchange.</p>
        : <ul className="round-events">{rounds[round - 1].map((event, index) =>
          <li key={index} data-side={event.startsWith('Crew') ? 'crew' : 'wild'}>{event}</li>
        )}</ul>}
      <div className="replay-controls">
        <Button variant="outline" disabled={round === 0} onClick={() => onRound(round - 1)}><ArrowLeft size={15}/> Previous round</Button>
        <Button disabled={round === finalRound} onClick={() => onRound(round + 1)}>{round === 0 ? 'Play round 1' : 'Next round'}<ArrowRight size={15}/></Button>
        {round < finalRound && <Button variant="ghost" onClick={() => onRound(finalRound)}><FastForward size={15}/> Jump to result</Button>}
      </div>
    </section>
  </>
}
