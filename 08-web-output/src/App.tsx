import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Camera, Check, ChevronDown, Expand, ExternalLink, Globe, Maximize2, MessageCircle, Minimize2, RotateCcw, Sparkles } from 'lucide-react'
import { asset, awards, events, officialLinks, sections, team, type SectionMeta } from './data'

const pollChoices = [
  ['A', 'A stronger resume', 'Projects • competitions • proof'],
  ['B', 'A stronger circle', 'Friends who build with you'],
  ['C', 'A stronger voice', 'Speaking • presenting • leading'],
  ['D', 'A stronger direction', 'Exposure before you choose a path'],
]
const identityCards = [
  ['BUILDER', 'I like making things.', 'Coding • Projects • GitHub'],
  ['CREATIVE', 'I like ideas & visuals.', 'Design • Content • UI'],
  ['SPEAKER', 'I like explaining.', 'Presenting • Pitching • Hosting'],
  ['ORGANIZER', 'I make things happen.', 'Events • Teams • Leadership'],
]
const categories = [
  ['TECHNICAL', 'Blindfold Coding · Output Quest · Bug Smash'], ['CREATIVE', 'Tech Mehendi · E-Art · Best Click / Reel'],
  ['COMMUNICATION', 'Tech Toasters · Pitch in 1 Minute · Group Discussion'], ['ENTREPRENEURSHIP', 'Shark Tank · Idea Sharing · Project Expo'],
  ['RESEARCH', 'NCTCT-2K26 · Best Paper · Proceedings'], ['COMMUNITY', 'CSI Rewind · Awareness · Networking'],
]
const skills = [
  ['Technical', 'coding · tools · debugging'], ['Communication', 'speaking · writing · pitching'], ['Collaboration', 'teams · deadlines · feedback'],
  ['Creative', 'design · content · storytelling'], ['Leadership', 'ownership · decisions · execution'], ['Professional', 'network · proof · confidence'],
]
const journey = [
  ['YEAR 1', 'EXPLORE', 'Attend · try · meet people'], ['YEAR 2', 'PARTICIPATE', 'Volunteer · build · compete'],
  ['YEAR 3', 'LEAD', 'Run events · coordinate · take ownership'], ['YEAR 4', 'MENTOR', 'Guide juniors · transfer knowledge · strengthen the chapter'],
]
const upcoming = ['Spin the Wheel', 'Escape Room', 'AI Prompt Battle', 'CSI Rewind Carnival', 'Guess the Logo', 'Pitch in 1 Minute', 'Tech Treasure Hunt']
const flow = [
  ['01', 'IDEA', 'What should we run?'], ['02', 'PLAN', 'People · venue · rules'], ['03', 'PROMOTE', 'Design · media · publicity'], ['04', 'RUN', 'Host · manage · solve'], ['05', 'REVIEW', 'Report · feedback · learn'],
]

function initials(name: string) { return name.replace(/[^a-zA-Z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('') }

function ChoiceCard({ label, title, detail, selected, onClick }: { label?: string; title: string; detail: string; selected: boolean; onClick: () => void }) {
  return <button className={`choice-card ${selected ? 'selected' : ''}`} onClick={onClick} aria-pressed={selected}>
    <span className="choice-label">{selected ? <Check size={16} /> : label}</span><strong>{title}</strong><small>{detail}</small>
  </button>
}

function SectionFrame({ meta, children }: { meta: SectionMeta; children: ReactNode }) {
  return <section className={`section section-${meta.id}`} aria-labelledby={`title-${meta.id}`}>
    <div className="orb orb-one" /><div className="orb orb-two" />
    <div className="section-header"><span className="eyebrow"><i /> {meta.number} / {meta.eyebrow}</span><h1 id={`title-${meta.id}`}>{meta.title}</h1><p>{meta.summary}</p></div>
    <div className="section-content">{children}</div>
  </section>
}

type BodyProps = { meta: SectionMeta; poll: string | null; setPoll: (value: string | null) => void; identities: string[]; setIdentities: (value: string[]) => void; category: string; setCategory: (value: string) => void; poster: number; setPoster: (value: number) => void; flowIndex: number; setFlowIndex: (value: number) => void; journeyIndex: number; setJourneyIndex: (value: number) => void }

function SectionBody(props: BodyProps) {
  const { meta, poll, setPoll, identities, setIdentities, category, setCategory, poster, setPoster, flowIndex, setFlowIndex, journeyIndex, setJourneyIndex } = props
  if (meta.id === 'welcome') return <><div className="brand-lockup"><img src={asset('01-branding/CSI-Logo.png')} alt="Computer Society of India logo" /><span className="lock-line" /><img src={asset('01-branding/DIET-Logo.png')} alt="Dadi Institute of Engineering and Technology logo" /></div><div className="hero-copy"><span className="hero-kicker">DIET CSI STUDENT CHAPTER</span><h2>More than<br /><em>a membership.</em></h2><p>A place to build skills, people, confidence, projects — and a story worth telling.</p></div><span className="start-cue">Start <ChevronDown size={18} /></span></>
  if (meta.id === 'college') return <><div className="choice-grid">{pollChoices.map(([label, title, detail]) => <ChoiceCard key={label} label={label} title={title} detail={detail} selected={poll === label} onClick={() => setPoll(poll === label ? null : label)} />)}</div><div className={`reveal-note ${poll ? 'visible' : ''}`}>The answer is why <strong>CSI</strong> can matter to you.<button onClick={() => setPoll(null)} aria-label="Reset college choices"><RotateCcw size={15} /></button></div></>
  if (meta.id === 'why') return <><div className="big-question">College gives you a degree.<br /><span>What gives you the experience?</span></div><div className="four-grid">{['LEARN', 'BUILD', 'CONNECT', 'LEAD'].map((item, i) => <article key={item} className="number-card"><b>0{i + 1}</b><strong>{item}</strong></article>)}</div></>
  if (meta.id === 'identity') return <><div className="choice-grid identity-grid">{identityCards.map(([title, line, detail]) => <ChoiceCard key={title} title={title} detail={`${line} ${detail}`} selected={identities.includes(title)} onClick={() => setIdentities(identities.includes(title) ? identities.filter((x) => x !== title) : [...identities, title])} />)}</div><div className={`reveal-note ${identities.length ? 'visible' : ''}`}>You do not have to be just one. <strong>CSI is where these roles overlap.</strong></div></>
  if (meta.id === 'what-is-csi') return <div className="ecosystem"><div className="center-node">CSI</div>{['LEARN', 'COMPETE', 'CREATE', 'LEAD', 'CONNECT', 'RESEARCH'].map((item) => <span key={item}>{item}</span>)}</div>
  if (meta.id === 'comparison') return <><div className="compare-grid"><article><span>01</span><h3>Different organizations.</h3><p>Student chapters offer different experiences, activities, and pathways to explore.</p></article><article><span>02</span><h3>Different strengths.</h3><p>Choose the experiences that help you learn, build, communicate, lead, and connect.</p></article></div><div className="compare-close">The question is not “Which organization is best?”<br /><strong>The question is “Which platform helps you do more?”</strong></div></>
  if (meta.id === 'diet-csi') return <><div className="chapter-constellation"><img src={asset('01-branding/CSI-Logo.png')} alt="Computer Society of India logo" /><div><span>DIET CSI</span><strong>Student Chapter</strong></div><img src={asset('01-branding/DIET-Logo.png')} alt="Dadi Institute of Engineering and Technology logo" /></div><div className="chapter-pillars"><span>LEARN</span><span>BUILD</span><span>CONNECT</span><span>LEAD</span></div></>
  if (meta.id === 'what-we-do') return <><div className="filter-row" role="tablist" aria-label="Activity categories">{categories.map(([name]) => <button key={name} className={category === name ? 'active' : ''} onClick={() => setCategory(name)} role="tab" aria-selected={category === name}>{name}</button>)}</div><article className="category-stage"><span>ACTIVITY / {category}</span><h2>{category}</h2><p>{categories.find(([name]) => name === category)?.[1]}</p><small>Explore a role, a format, or a first attempt.</small></article></>
  if (meta.id === 'events') { const event = events[poster]; return <div className="event-view"><div className="poster-stack">{events.map((item, i) => <button key={item.name} className={`poster-card ${i === poster ? 'active' : ''}`} onClick={() => setPoster(i)} aria-label={`Show ${item.name} poster`} style={{ '--offset': `${(i - poster) * 18}px` } as CSSProperties}><img src={item.image} alt={`${item.name} event poster`} /></button>)}</div><article className="event-copy"><span>{event.category}</span><h2>{event.name}</h2><p>Conducted by DIET CSI Student Chapter.</p><div><button onClick={() => setPoster((poster - 1 + events.length) % events.length)} aria-label="Previous poster"><ArrowLeft /></button><b>{String(poster + 1).padStart(2, '0')} / {String(events.length).padStart(2, '0')}</b><button onClick={() => setPoster((poster + 1) % events.length)} aria-label="Next poster"><ArrowRight /></button></div></article></div> }
  if (meta.id === 'nctct') return <div className="nctct-layout"><div><span>NCTCT / SUPPLIED CHAPTER MEDIA</span><h2>The chapter beyond competitions.</h2><p>Research · industry interaction · paper presentation · project expo · academic collaboration.</p></div><figure><img src={asset('07-nctct/IMG-20260907-WA0028.jpg')} alt="Supplied NCTCT chapter event image" /><figcaption>Supplied NCTCT chapter media</figcaption></figure></div>
  if (meta.id === 'gain') return <div className="skill-stack">{skills.map(([name, details], i) => <article key={name} style={{ '--i': i } as CSSProperties}><span>0{i + 1}</span><h2>{name}</h2><p>{details}</p></article>)}</div>
  if (meta.id === 'beyond') return <div className="progression">{['INTEREST', 'PARTICIPATION', 'PRACTICE', 'PROJECT', 'EXPERIENCE', 'PROOF'].map((item, i) => <div key={item}><span>{String(i + 1).padStart(2, '0')}</span><strong>{item}</strong></div>)}</div>
  if (meta.id === 'journey') return <><div className="journey-rail">{journey.map(([year, action, detail], i) => <button key={year} className={journeyIndex === i ? 'active' : ''} onClick={() => setJourneyIndex(i)}><span>{year}</span><strong>{action}</strong><small>{detail}</small></button>)}</div><div className="journey-focus"><span>{journey[journeyIndex][0]}</span><h2>{journey[journeyIndex][1]}</h2><p>{journey[journeyIndex][2]}</p></div></>
  if (meta.id === 'team') return <div className="team-grid">{team.map((member) => <article className="team-card" key={`${member.role}-${member.name}`}><span>{initials(member.name)}</span><strong>{member.name}</strong><small>{member.role}</small></article>)}</div>
  if (meta.id === 'behind') return <><div className="flow-row">{flow.map(([number, name, detail], i) => <button key={name} className={flowIndex === i ? 'active' : ''} onClick={() => setFlowIndex(i)}><span>{number}</span><strong>{name}</strong><small>{detail}</small></button>)}</div><div className="flow-detail"><span>{flow[flowIndex][0]} / {flow[flowIndex][1]}</span><h2>{flow[flowIndex][2]}</h2></div></>
  if (meta.id === 'upcoming') return <div className="upcoming-grid">{upcoming.map((item, i) => <article key={item}><span>{String(i + 1).padStart(2, '0')}</span><h2>{item}</h2><small>COMING SOON</small></article>)}</div>
  if (meta.id === 'membership') return <><div className="membership"><article><span>CSI MEMBER</span><h2>Closer involvement</h2><p>Register, show up, try a role, and build momentum with the chapter.</p></article><article><span>NON-MEMBER</span><h2>Still welcome</h2><p>Start by attending, meeting people, and discovering where you can contribute.</p></article></div><div className="compare-close">Membership is not the destination.<br /><strong>Participation is.</strong></div></>
  if (meta.id === 'legacy') return <div className="award-grid">{awards.map((award, i) => <article key={award.name}><img src={award.image} alt={award.name} /><div><span>RECOGNITION / 0{i + 1}</span><h2>{award.name}</h2></div></article>)}<div className="legacy-line"><span>LEGACY</span><i /><span>RECOGNITION</span><i /><span>IMPACT</span><i /><strong>NEXT CHAPTER</strong></div></div>
  if (meta.id === 'join') return <div className="join-layout"><div className="join-flow">{['JOIN — Register as a CSI member', 'SHOW UP — Attend an event', 'TRY A ROLE — Volunteer for something small', 'BUILD — Take ownership', 'LEAD — Run something with a team'].map((item, i) => <p key={item}><span>0{i + 1}</span>{item}</p>)}</div><article className="qr-card"><img src={asset('04-registration-and-social/Registration-QR.png')} alt="CSI registration QR code" /><a href={officialLinks.registration} target="_blank" rel="noreferrer">Register now <ExternalLink size={16} /></a></article><div className="social-links"><a href={officialLinks.instagram} target="_blank" rel="noreferrer"><Camera /> Instagram</a><a href={officialLinks.facebook} target="_blank" rel="noreferrer"><MessageCircle /> Facebook</a><a href={officialLinks.website} target="_blank" rel="noreferrer"><Globe /> Website</a></div></div>
  return <div className="closing"><span>DON’T JUST ATTEND COLLEGE.</span><h2>Build your circle.<br />Build your skills.<br /><em>Build something people remember.</em></h2><div>{['JOIN', 'PARTICIPATE', 'CONTRIBUTE', 'LEAD'].map((item) => <b key={item}>{item}</b>)}</div></div>
}

function ProgressRail({ active, goTo }: { active: number; goTo: (index: number) => void }) { return <nav className="progress-rail" aria-label="Presentation sections">{sections.map((section, i) => <button key={section.id} onClick={() => goTo(i)} className={i === active ? 'active' : ''} aria-label={`Go to section ${section.number}: ${section.title}`} aria-current={i === active ? 'step' : undefined} />)}</nav> }

export default function App() {
  const [active, setActive] = useState(0)
  const [poll, setPollState] = useState<string | null>(() => localStorage.getItem('csi-poll'))
  const [identities, setIdentitiesState] = useState<string[]>(() => JSON.parse(localStorage.getItem('csi-identities') ?? '[]'))
  const [category, setCategory] = useState('TECHNICAL')
  const [poster, setPoster] = useState(0); const [flowIndex, setFlowIndex] = useState(0); const [journeyIndex, setJourneyIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false); const [isMobile, setIsMobile] = useState(false); const wheelLock = useRef(false)
  const setPoll = (value: string | null) => { setPollState(value); value ? localStorage.setItem('csi-poll', value) : localStorage.removeItem('csi-poll') }
  const setIdentities = (value: string[]) => { setIdentitiesState(value); localStorage.setItem('csi-identities', JSON.stringify(value)) }
  const goTo = (index: number) => setActive(Math.max(0, Math.min(sections.length - 1, index)))
  const next = () => goTo(active + 1); const previous = () => goTo(active - 1)
  useEffect(() => { const update = () => setIsMobile(window.matchMedia('(max-width: 760px)').matches); update(); window.addEventListener('resize', update); return () => window.removeEventListener('resize', update) }, [])
  useEffect(() => { const keys = (event: KeyboardEvent) => { if (event.defaultPrevented || isMobile) return; if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(event.key)) { event.preventDefault(); next() } if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) { event.preventDefault(); previous() } if (event.key === 'Home') { event.preventDefault(); goTo(0) } if (event.key === 'End') { event.preventDefault(); goTo(sections.length - 1) } if (event.key === 'Escape' && document.fullscreenElement) document.exitFullscreen() }; window.addEventListener('keydown', keys); return () => window.removeEventListener('keydown', keys) })
  useEffect(() => { const onWheel = (event: WheelEvent) => { if (isMobile || wheelLock.current || Math.abs(event.deltaY) < 20) return; wheelLock.current = true; event.deltaY > 0 ? next() : previous(); setTimeout(() => { wheelLock.current = false }, 650) }; window.addEventListener('wheel', onWheel, { passive: true }); return () => window.removeEventListener('wheel', onWheel) }, [active, isMobile])
  useEffect(() => { const sync = () => setIsFullscreen(Boolean(document.fullscreenElement)); document.addEventListener('fullscreenchange', sync); return () => document.removeEventListener('fullscreenchange', sync) }, [])
  const bodyProps = useMemo(() => ({ poll, setPoll, identities, setIdentities, category, setCategory, poster, setPoster, flowIndex, setFlowIndex, journeyIndex, setJourneyIndex }), [poll, identities, category, poster, flowIndex, journeyIndex])
  const toggleFullscreen = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
  return <main className="presentation-shell">
    <div className="grid-noise" />
    {!isMobile && <><ProgressRail active={active} goTo={goTo} /><header className="topbar"><span><Sparkles size={15} /> DIET CSI STUDENT CHAPTER</span><button onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}>{isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}</button></header><div className="desktop-stage" key={sections[active].id}><SectionFrame meta={sections[active]}><SectionBody meta={sections[active]} {...bodyProps} /></SectionFrame></div><footer className="presentation-controls"><button onClick={previous} disabled={active === 0} aria-label="Previous section"><ArrowLeft /></button><span><b>{String(active + 1).padStart(2, '0')}</b> / {String(sections.length).padStart(2, '0')} <em>{sections[active].title}</em></span><button onClick={next} disabled={active === sections.length - 1} aria-label="Next section"><ArrowRight /></button><button className="expand" onClick={toggleFullscreen} aria-label="Toggle full screen"><Expand size={18} /></button></footer></>}
    {isMobile && <div className="mobile-story">{sections.map((meta) => <SectionFrame key={meta.id} meta={meta}><SectionBody meta={meta} {...bodyProps} /></SectionFrame>)}</div>}
  </main>
}
