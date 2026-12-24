"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { personalProfile } from "@/data/portfolio";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

const INTRO_SCRIPT =
  "Hi, welcome to my portfolio. I'm Priyanka Yadav, a third-year Computer Science student and full-stack developer. I build web applications with React, Next.js, Node.js and Supabase. Take a look around!";

const CAPTION_SEGMENTS = [
  "Hi, welcome to my portfolio.",
  "I'm Priyanka Yadav, a third-year Computer Science student and full-stack developer.",
  "I build web applications with React, Next.js, Node.js and Supabase.",
  "Take a look around!",
] as const;

const SEGMENT_OFFSETS = CAPTION_SEGMENTS.reduce<number[]>((acc, seg, idx) => {
  const prevEnd = idx === 0 ? 0 : acc[idx - 1] + CAPTION_SEGMENTS[idx - 1].length;
  const start = INTRO_SCRIPT.indexOf(seg, prevEnd);
  acc.push(start >= 0 ? start : prevEnd);
  return acc;
}, []);

type SpeechState = "idle" | "playing" | "paused" | "ended" | "unsupported";

function pickFemaleEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const english = voices.filter((v) => /^en(-|_|$)/i.test(v.lang));
  if (english.length === 0) return voices[0] ?? null;

  const preferredNames = [
    /google.*(uk|us).*english.*female/i,
    /microsoft.*(neerja|aria|jenny|sonia|libby|zira|clara|emma|ava)/i,
    /(samantha|moira|karen|tessa|victoria|kate|serena|veena)/i,
    /female|woman/i,
  ];

  for (const pattern of preferredNames) {
    const match = english.find((v) => pattern.test(v.name));
    if (match) return match;
  }

  return english.find((v) => /en-IN/i.test(v.lang)) ?? english[0] ?? null;
}

/**
 * About Section Seated Twin Avatar + Interactive Voiceover Intro:
 * - Never autoplays sound; starts only when visitor clicks "Hear my intro".
 * - Uses Web Speech API choosing the most natural female English voice available.
 * - Crossfades pixel-matched sitting.webp <-> talking.webp cleanly while speaking,
 *   returning immediately to sitting.webp when paused or finished.
 * - Shows live synchronized captions, Pause/Resume, and Replay controls.
 * - Keeps your real portrait (priyanka.jpg) displayed cleanly alongside.
 */
export function AboutVoiceIntro() {
  const reduceMotion = useReducedMotionSafe();
  const [speechState, setSpeechState] = useState<SpeechState>("idle");
  const [isTalkingFrame, setIsTalkingFrame] = useState(false);
  const [activeCaptionIdx, setActiveCaptionIdx] = useState(0);
  const [voiceLabel, setVoiceLabel] = useState<string>("");

  const mouthTimerRef = useRef<number | null>(null);
  const captionTimerRef = useRef<number | null>(null);

  const stopTimers = useCallback(() => {
    if (mouthTimerRef.current !== null) {
      window.clearInterval(mouthTimerRef.current);
      mouthTimerRef.current = null;
    }
    if (captionTimerRef.current !== null) {
      window.clearInterval(captionTimerRef.current);
      captionTimerRef.current = null;
    }
  }, []);

  const startTalkingCadence = useCallback(() => {
    stopTimers();
    if (!reduceMotion) {
      setIsTalkingFrame(true);
      mouthTimerRef.current = window.setInterval(() => {
        setIsTalkingFrame((prev) => !prev);
      }, 210);
    } else {
      setIsTalkingFrame(true);
    }

    // Fallback caption progression for browsers that don't fire onboundary
    const startedAt = Date.now();
    captionTimerRef.current = window.setInterval(() => {
      const sec = (Date.now() - startedAt) / 1000;
      if (sec < 2.2) setActiveCaptionIdx(0);
      else if (sec < 6.4) setActiveCaptionIdx(1);
      else if (sec < 10.6) setActiveCaptionIdx(2);
      else setActiveCaptionIdx(3);
    }, 250);
  }, [reduceMotion, stopTimers]);

  // Cancel speech cleanly on unmount
  useEffect(() => {
    return () => {
      stopTimers();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [stopTimers]);

  const speakIntro = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSpeechState("unsupported");
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();
    stopTimers();

    const utterance = new SpeechSynthesisUtterance(INTRO_SCRIPT);
    utterance.lang = "en-US";
    utterance.rate = 0.96;
    utterance.pitch = 1.04;

    const chosen = pickFemaleEnglishVoice(synth.getVoices());
    if (chosen) {
      utterance.voice = chosen;
      utterance.lang = chosen.lang;
      setVoiceLabel(chosen.name.replace(/Microsoft |Google /i, "").trim());
    }

    utterance.onstart = () => {
      setSpeechState("playing");
      setActiveCaptionIdx(0);
      startTalkingCadence();
    };

    utterance.onboundary = (event) => {
      if (typeof event.charIndex === "number") {
        let idx = 0;
        for (let i = SEGMENT_OFFSETS.length - 1; i >= 0; i--) {
          if (event.charIndex >= SEGMENT_OFFSETS[i]) {
            idx = i;
            break;
          }
        }
        setActiveCaptionIdx(idx);
      }
    };

    utterance.onend = () => {
      stopTimers();
      setIsTalkingFrame(false);
      setSpeechState("ended");
      setActiveCaptionIdx(CAPTION_SEGMENTS.length - 1);
    };

    utterance.onerror = () => {
      stopTimers();
      setIsTalkingFrame(false);
      setSpeechState("idle");
    };

    setSpeechState("playing");
    setActiveCaptionIdx(0);
    synth.speak(utterance);
  }, [startTalkingCadence, stopTimers]);

  function handlePauseResume() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (speechState === "playing") {
      synth.pause();
      stopTimers();
      setIsTalkingFrame(false);
      setSpeechState("paused");
    } else if (speechState === "paused") {
      synth.resume();
      setSpeechState("playing");
      startTalkingCadence();
    }
  }

  function handleReplay() {
    speakIntro();
  }

  const showCaptions = speechState === "playing" || speechState === "paused" || speechState === "ended" || speechState === "unsupported";

  return (
    <div className="about-voice-stage">
      {/* Seated Avatar (pixel-matched sitting.webp <-> talking.webp on exact same stool) */}
      <div className="about-seated-frame">
        <span className="about-stage-glow" aria-hidden="true" />
        <div className="about-seated-stack">
          <Image
            src="/images/avatar/poses/sitting.webp"
            alt="Priyanka Yadav 3D character sitting on an oak stool"
            width={768}
            height={1024}
            loading="lazy"
            aria-hidden={isTalkingFrame}
            className={cn("about-seated-img", !isTalkingFrame && "is-visible")}
          />
          <Image
            src="/images/avatar/poses/talking.webp"
            alt="Priyanka Yadav 3D character speaking her introduction"
            width={768}
            height={1024}
            loading="lazy"
            aria-hidden={!isTalkingFrame}
            className={cn("about-seated-img", isTalkingFrame && "is-visible")}
          />
        </div>
        <span className="about-seated-shadow" aria-hidden="true" />

        {/* Real portrait kept cleanly displayed in corner medallion */}
        <div className="about-real-medallion">
          <Image
            src={personalProfile.portraitPath}
            alt={personalProfile.fullName}
            width={672}
            height={605}
            loading="lazy"
            className="about-real-img"
          />
        </div>
      </div>

      {/* Voiceover Controls */}
      <div className="voice-controls-panel">
        <div className="voice-btn-row">
          {(speechState === "idle" || speechState === "ended" || speechState === "unsupported") && (
            <button
              type="button"
              onClick={speakIntro}
              className="voice-btn is-primary"
              aria-label="Hear my spoken introduction"
            >
              <Volume2 size={15} aria-hidden="true" />
              <span>{speechState === "ended" ? "Replay intro" : "Hear my intro"}</span>
            </button>
          )}

          {speechState === "playing" && (
            <button
              type="button"
              onClick={handlePauseResume}
              className="voice-btn is-primary"
              aria-label="Pause spoken introduction"
            >
              <Pause size={15} aria-hidden="true" />
              <span>Pause</span>
            </button>
          )}

          {speechState === "paused" && (
            <button
              type="button"
              onClick={handlePauseResume}
              className="voice-btn is-primary"
              aria-label="Resume spoken introduction"
            >
              <Play size={15} aria-hidden="true" />
              <span>Resume</span>
            </button>
          )}

          {(speechState === "playing" || speechState === "paused") && (
            <button
              type="button"
              onClick={handleReplay}
              className="voice-btn"
              aria-label="Replay introduction from the start"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Replay</span>
            </button>
          )}

          {speechState === "playing" && (
            <span className="voice-eq" aria-hidden="true">
              <i /><i /><i />
            </span>
          )}
        </div>

        {/* Synchronized Live Captions */}
        {showCaptions && (
          <div className="voice-captions-box" aria-live="polite">
            {CAPTION_SEGMENTS.map((line, idx) => (
              <p
                key={line}
                className={cn(
                  "voice-caption-line",
                  idx === activeCaptionIdx && (speechState === "playing" || speechState === "paused") && "is-active"
                )}
              >
                {line}
              </p>
            ))}
            {speechState === "unsupported" && (
              <span className="voice-meta-note">
                Speech playback is unavailable in this browser — captions shown above.
              </span>
            )}
            {speechState !== "unsupported" && voiceLabel && (
              <span className="voice-meta-note">Voice: {voiceLabel}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
