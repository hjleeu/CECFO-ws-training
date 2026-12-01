import { centsOff, median, TOLERANCE_CENTS } from "./pitch"

const TAIL_CENTS = 60
const NEVER_LANDED_SECS = 0.4
const LONG_NOTE_SECS = 0.8
const STABLE_CENTS = 10
const RELEASE_GRACE_SECS = 0.1
const RELEASE_SECS = 0.35
const RELEASE_GAP_SECS = 0.15
const RELEASE_SEARCH_SECS = 0.6
const RHYTHM_SPREAD_SECS = 0.25
const ATTACK_GRACE_SECS = 0.07
const ATTACK_SECS = 0.3
const FLUENCY_FROM = 0.5
const FLUENCY_TO = 0.95
const MIN_DELAYS = 3

export interface NoteResult {
    measure: number
    note: number
    label: string // char + note
    cents: number | null
    verdict: "ok" | "off" | "silent"
    delay: number | null
    dur: number
    spread: number | null
    release: number | null
    frames: number
    voiced: number
    attack: number | null
}

export interface Skills {
    pitch: number | null // 音准
    rhythm: number | null // 进拍
    stability: number | null // 长音稳定性
    fluency: number | null // 流畅度
    attack: number | null // 起音
    release: number | null // 收音
}

export interface PracticeReport {
    ok: number
    off: number
    silent: number
    accuracy: number
    bias: number
    delay: number | null // Average entry delay.
    wrong: NoteResult[]
    skills: Skills
}

export interface Frame {
    sec: number
    hz: number
    voiced: boolean
}

export function stdDev(xs: number[]): number {
    const m = xs.reduce((a, b) => a + b, 0) / xs.length
    return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length)
}

export function measureEntry(frames: Frame[], heard: number, dur: number, prevMidis: number[], midis: number[]) {
    const span = frames.filter(f => f.voiced && f.sec >= heard - 0.1 && f.sec < heard + dur)
    const samePitch = prevMidis.some(a => midis.some(b => (a - b) % 12 === 0))
    const entry = span.find(f => !prevMidis.some(m => Math.abs(centsOff(f.hz, m)) <= TAIL_CENTS))
    const landed = entry === undefined ? undefined : span.find(f => f.sec >= entry.sec && midis.some(m => Math.abs(centsOff(f.hz, m)) <= TOLERANCE_CENTS))

    return samePitch || entry === undefined
        ? null
        : {
            delay: entry.sec - heard,
            attack: landed ? landed.sec - entry.sec : NEVER_LANDED_SECS
        }
}

// 实际收音和预估收音直接的差距。
export function measureRelease(frames: Frame[], entrySec: number, dur: number) : number {
    let offset = entrySec
    for (const f of frames) {
        if (f.voiced && f.sec >= entrySec && f.sec <= entrySec + dur + RELEASE_SEARCH_SECS) {
            if (f.sec - offset > RELEASE_GAP_SECS) { break }
            offset = f.sec
        }
    }
    return offset - entrySec - dur
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const average = (xs: number[]) => (xs.length > 0 ? Math.round((100 * xs.reduce((a, b) => a + b, 0)) / xs.length) : null)

export function buildReport(results: NoteResult[]): PracticeReport {
    const ok = results.filter(r => r.verdict === "ok").length
    const off = results.filter(r => r.verdict === "off").length
    const silent = results.filter(r => r.verdict === "silent").length   
    const delays = results.flatMap(r => (r.delay !== null ? [r.delay] : []))
    const offsets = results.flatMap(r => (r.cents !== null ? [r.cents] : []))
    const accuracy = ok + off > 0 ? Math.round((100 * ok) / (ok + off)) : 0

    const frames = results.reduce((a, r) => a + r.frames, 0)
    const voiced = results.reduce((a, r) => a + r.voiced, 0)

    const skills: Skills = {
        pitch: ok + off > 0 ? accuracy : null,
        rhythm: delays.length >= MIN_DELAYS ? average([clamp01(1 - stdDev(delays) / RHYTHM_SPREAD_SECS)]) : null,
        stability: average(results.filter(r => r.dur >= LONG_NOTE_SECS && r.spread !== null).map(r => clamp01(1 - ((r.spread ?? 0) - STABLE_CENTS) / 40))),
        fluency: frames > 0 ? average([clamp01(voiced / frames - FLUENCY_FROM) / (FLUENCY_TO - FLUENCY_FROM)]) : null,
        attack: average(results.filter(r => r.attack !== null).map(r => clamp01(1 - ((r.attack ?? 0) - ATTACK_GRACE_SECS) / (ATTACK_SECS - ATTACK_GRACE_SECS)))),
        release: average(results.filter(r => r.release !== null).map(r => clamp01(1 - (Math.abs(r.release ?? 0) - RELEASE_GAP_SECS) / (RELEASE_SECS - RELEASE_GRACE_SECS))))
    }

    return {
        ok, off, silent, accuracy,
        bias: Math.round(median(offsets)),
        delay: delays.length > 0 ? delays.reduce((a, b) => a + b, 0) / delays.length : null,
        wrong: results.filter(r => r.verdict === "off").sort((a, b) => Math.abs(b.cents ?? 0) - Math.abs(a.cents ?? 0)),
        skills
    }
}