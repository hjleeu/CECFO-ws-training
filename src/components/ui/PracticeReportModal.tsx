"use client"

import { PracticeReport } from "@/lib/practiceReport"
import { X } from "lucide-react"
import { useEffect } from "react"
import "@/styles/practice-report.css"
import { RadarChart } from "./RadarChart"
import { useLanguage } from "@/lib/i18n/LanguageProvider"

interface Props {
    report: PracticeReport
    onClose: () => void
    onJump: (measure: number, note: number) => void
}

const MAX_ROWS = 15

function formatDiff(cents: number) {
    const abs = Math.abs(cents)
    const semitones = abs >= 100 ? ` (${(abs / 100).toFixed(1)} st)` : ''
    return `${cents < 0 ? '↓' : '↑'} ${abs}¢ ${cents < 0 ? "lower" : "higher"}${semitones}`
}

export function PracticeReportModal({ report, onClose, onJump}: Props) {
    const { t } = useLanguage()

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") { onClose() }
            if (e.key === "Escape" || e.key === "ArrowLeft" || e.key === "ArrowRight") { e.stopImmediatePropagation() } 
        }
        window.addEventListener("keydown", onKey, true)
        return () => window.removeEventListener("keydown", onKey, true)
    }, [onClose])

    const { ok, off, silent, accuracy, bias, delay, wrong, skills } = report

    const skillList = [
        { name: t.practice.skills.pitch, value: skills.pitch },
        { name: t.practice.skills.rhythm, value: skills.rhythm },
        { name: t.practice.skills.stability, value: skills.stability },
        { name: t.practice.skills.fluency, value: skills.fluency },
        { name: t.practice.skills.attack, value: skills.attack },
        { name: t.practice.skills.release, value: skills.release },
    ]

    return (
        <div
            className="report-overlay"
            onClick={onClose}
            onTouchStart={e => e.stopPropagation()}
            onTouchEnd={e => e.stopPropagation()}
        >
            <div
                className="report-modal"
                role="dialog"
                aria-modal="true"
                onClick={e => e.stopPropagation()}
            >
                <button type="button" className="report-close" onClick={onClose} aria-label="Close">
                    <X />
                </button>
                <h2 className="report-title">{t.practice.result}</h2>
                <div className="report-score">
                    <span className="report-percent">{accuracy}%</span>
                    <span className="report-sub">{ok}{t.practice.onPitch} · {off}{t.practice.outOfTune} · {silent}{t.practice.notSung} </span>
                </div>
                <RadarChart axes={skillList.map(s => ({ label: s.name, value: s.value}))}></RadarChart>
                <div className="report-stats">
                    <div className="report-stat">
                        <span className="report-stat-label">{t.practice.averagePitch}</span>
                        <span className="report-stat-value">
                            {bias === 0 ? t.practice.onPitch : `${bias > 0 ? '+' : ''}${bias}¢ ${bias > 0 ? t.practice.higher : t.practice.lower}`}
                        </span>
                    </div>
                    <div className="report-stat">
                        <span className="report-stat-label">{t.practice.entryDelay}</span>
                        <span className="report-stat-value">
                            {delay === null ? '-' : `${delay >= 0 ? '+' : ''}${delay.toFixed(2)}s ${delay >= 0 ? t.practice.late : t.practice.early}`}
                        </span>
                    </div>
                </div>
                <h3 className="report-subtitle">{t.practice.noteToReview}</h3>
                {wrong.length === 0 ? (
                    <p className="report-empty">{t.practice.goodJob}</p>
                ) : (
                    <ul className="report-list">
                        {wrong.slice(0, MAX_ROWS).map((r, i) => (
                            <li key={i}>
                                <button type="button" className="report-row" onClick={() => onJump(r.measure, r.note)}>
                                    <span className="report-where">{t.practice.bar.replace("{n}", String(r.measure + 1))} · {r.label}</span>
                                    <span className="report-diff">{formatDiff(r.cents ?? 0)}</span>
                                </button>
                            </li>
                        ))}
                        {wrong.length > MAX_ROWS && <li className="report-more">{t.practice.andMore.replace("{n}", String(wrong.length - MAX_ROWS))}</li>}
                    </ul>
                )}
            </div>
        </div>
    )
}