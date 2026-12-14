import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Cpu,
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Sliders,
  BookOpen,
  HelpCircle,
  Volume2,
  VolumeX,
  Monitor,
  Smartphone,
  Check,
  X,
  Layers,
  Activity,
  HardDrive,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Clock
} from 'lucide-react';

/**
 * ============================================================================
 * OSKERNEL LAB — OPERATING SYSTEMS, CPU SCHEDULING & MEMORY VIRTUAL LAB
 * Single-File Self-Contained Virtual Lab for Phones, Laptops & Smartboards
 * ============================================================================
 */

const OS_THEMES = {
  kernelCyan: {
    id: 'kernelCyan',
    name: 'Kernel Cyan Dark',
    isLight: false,
    bg: '#050911',
    canvasBg: '#070D19',
    panel: '#0B1322',
    panelAlt: '#111D33',
    border: '#1E3152',
    accent: '#38BDF8',
    accentAlt: '#10B981',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
    text: '#E6F1FA',
    muted: '#869DBB'
  },
  linuxGreen: {
    id: 'linuxGreen',
    name: 'Linux Terminal Green',
    isLight: false,
    bg: '#040D08',
    canvasBg: '#06130C',
    panel: '#0A1C12',
    panelAlt: '#10291B',
    border: '#1E4730',
    accent: '#22C55E',
    accentAlt: '#38BDF8',
    accentSoft: 'rgba(34, 197, 94, 0.16)',
    text: '#E6FAEE',
    muted: '#7FB093'
  },
  whiteboard: {
    id: 'whiteboard',
    name: 'Classroom Whiteboard Light',
    isLight: true,
    bg: '#F8FAFC',
    canvasBg: '#F1F5F9',
    panel: '#FFFFFF',
    panelAlt: '#E2E8F0',
    border: '#CBD5E1',
    accent: '#0284C7',
    accentAlt: '#059669',
    accentSoft: 'rgba(2, 132, 199, 0.12)',
    text: '#0F172A',
    muted: '#475569'
  },
  amberMainframe: {
    id: 'amberMainframe',
    name: 'Amber Mainframe',
    isLight: false,
    bg: '#090704',
    canvasBg: '#0F0B06',
    panel: '#161109',
    panelAlt: '#221A0E',
    border: '#403018',
    accent: '#F59E0B',
    accentAlt: '#10B981',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    text: '#FFF8EB',
    muted: '#A88E68'
  }
};

const PROCESS_PALETTE = [
  '#38BDF8', // P1 Sky Cyan
  '#10B981', // P2 Emerald
  '#F59E0B', // P3 Amber
  '#A855F7', // P4 Violet
  '#EC4899', // P5 Pink
  '#F97316'  // P6 Orange
];

const DEFAULT_CPU_PROCESSES = [
  { id: 'P1', at: 0, bt: 7, priority: 3, color: PROCESS_PALETTE[0] },
  { id: 'P2', at: 1, bt: 2, priority: 1, color: PROCESS_PALETTE[1] },
  { id: 'P3', at: 2, bt: 1, priority: 4, color: PROCESS_PALETTE[2] },
  { id: 'P4', at: 3, bt: 3, priority: 2, color: PROCESS_PALETTE[3] }
];

const RR_CPU_PROCESSES = [
  { id: 'P1', at: 0, bt: 5, priority: 2, color: PROCESS_PALETTE[0] },
  { id: 'P2', at: 1, bt: 4, priority: 1, color: PROCESS_PALETTE[1] },
  { id: 'P3', at: 2, bt: 2, priority: 4, color: PROCESS_PALETTE[2] },
  { id: 'P4', at: 3, bt: 3, priority: 3, color: PROCESS_PALETTE[3] }
];

/**
 * ============================================================================
 * 8 PRE-BUILT OPERATING SYSTEMS LAB EXPERIMENTS (4 UNITS)
 * ============================================================================
 */
const OS_EXPERIMENTS = [
  {
    id: 'exp01',
    unit: 'Unit 1 — CPU Process Scheduling',
    title: 'Exp 01: FCFS & Non-Preemptive SJF Scheduling',
    domain: 'cpu',
    defaultAlgo: 'FCFS',
    algos: [
      { id: 'FCFS', label: 'FCFS (First-Come First-Served)' },
      { id: 'SJF', label: 'SJF (Non-Preemptive Shortest Job)' }
    ],
    formulas: [
      'Turnaround Time (TAT) = Completion Time (CT) − Arrival Time (AT)',
      'Waiting Time (WT) = Turnaround Time (TAT) − Burst Time (BT)',
      'Avg Waiting Time = Σ(WT) / n'
    ],
    theory:
      'In FCFS, processes execute strictly in arrival order—causing the Convoy Effect when a long CPU-bound job (P1, BT=7) blocks short jobs (P2, P3). Switch to Non-Preemptive SJF to dispatch the shortest available burst next and dramatically cut Average Waiting Time!'
  },
  {
    id: 'exp02',
    unit: 'Unit 1 — CPU Process Scheduling',
    title: 'Exp 02: Round Robin (Time Quantum) & Preemptive Priority',
    domain: 'cpu',
    defaultAlgo: 'RR',
    algos: [
      { id: 'RR', label: 'Round Robin (Time-Sliced)' },
      { id: 'PRIORITY', label: 'Preemptive Priority (1 = Highest)' }
    ],
    formulas: [
      'Max Ready Wait (RR) ≤ (n − 1) × q',
      'CPU Utilization (%) = (Active CPU Ticks / Total Elapsed Ticks) × 100'
    ],
    theory:
      'Round Robin assigns each process in the circular Ready Queue a fixed Time Quantum (q = 1 to 6 ms), preempting unfinished tasks back to the queue tail for fair interactive responsiveness. Switch to Preemptive Priority to immediately preempt running tasks when a higher-priority process (lower number) arrives.'
  },
  {
    id: 'exp03',
    unit: 'Unit 2 — Deadlock & Process Synchronization',
    title: "Exp 03: Banker's Algorithm (Safe Sequence & Deadlock Check)",
    domain: 'banker',
    defaultAlgo: 'SAFE',
    algos: [
      { id: 'SAFE', label: 'Safe Resource State (Available: 3, 3, 2)' },
      { id: 'UNSAFE', label: 'Unsafe / Deadlock State (Available: 1, 0, 0)' }
    ],
    formulas: [
      'Need[i][j] = Max[i][j] − Allocation[i][j]',
      'Safety Condition: Finish[i] == false AND Need[i] ≤ Work',
      'On Release: Work = Work + Allocation[i]'
    ],
    theory:
      "Dijkstra's Banker's Algorithm avoids deadlock by verifying whether at least one Safe Sequence exists where every process can acquire its remaining Need using current Work resources and release its Allocation back to the pool. Toggle Unsafe State to see deadlock detection!"
  },
  {
    id: 'exp04',
    unit: 'Unit 2 — Deadlock & Process Synchronization',
    title: 'Exp 04: Producer-Consumer Bounded Buffer (Semaphores)',
    domain: 'sync',
    defaultAlgo: 'SEM',
    algos: [
      { id: 'SEM', label: 'Counting Semaphores (Empty, Full, Mutex)' }
    ],
    formulas: [
      'Invariant: Empty + Full = Buffer Capacity (N = 6)',
      'Producer: wait(Empty) → wait(Mutex) → insert() → signal(Mutex) → signal(Full)',
      'Consumer: wait(Full) → wait(Mutex) → remove() → signal(Mutex) → signal(Empty)'
    ],
    theory:
      'The bounded-buffer problem coordinates asynchronous Producer and Consumer threads sharing a 6-slot circular buffer. Binary semaphore Mutex (1) ensures mutual exclusion, while counting semaphores Empty and Full block producers on overflow and consumers on underflow.'
  },
  {
    id: 'exp05',
    unit: 'Unit 3 — Virtual Memory & Page Replacement',
    title: 'Exp 05: FIFO vs LRU Page Replacement Simulator',
    domain: 'paging',
    defaultAlgo: 'LRU',
    defaultFrames: 3,
    defaultRefString: '7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2',
    algos: [
      { id: 'FIFO', label: 'FIFO (First-In First-Out)' },
      { id: 'LRU', label: 'LRU (Least Recently Used)' }
    ],
    formulas: [
      'Page Fault Rate = Total Page Faults / Total Page References',
      'Hit Ratio (%) = (Page Hits / Total References) × 100',
      'EAT = (1 − p) × Memory_Access + p × Page_Fault_Service_Time'
    ],
    theory:
      'When a referenced virtual page is absent from physical RAM frames, a Page Fault occurs. FIFO evicts the oldest loaded page regardless of recent usage, whereas LRU exploits temporal locality by replacing the page unused for the longest time.'
  },
  {
    id: 'exp06',
    unit: 'Unit 3 — Virtual Memory & Page Replacement',
    title: "Exp 06: Optimal (OPT) Paging & Belady's Anomaly Lab",
    domain: 'paging',
    defaultAlgo: 'BELADY_FIFO',
    defaultFrames: 3,
    defaultRefString: '1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5',
    algos: [
      { id: 'BELADY_FIFO', label: "FIFO (Test Belady's Anomaly: 3 vs 4 Frames)" },
      { id: 'OPT', label: 'OPT (Optimal Future-Lookahead)' }
    ],
    formulas: [
      "Belady's Anomaly (FIFO): Faults(4 Frames) = 10 > Faults(3 Frames) = 9",
      'Stack Property (LRU & OPT): Faults(k + 1 Frames) ≤ Faults(k Frames)'
    ],
    theory:
      "Normally, adding RAM frames reduces page faults. However, on string '1,2,3,4,1,2,5,1,2,3,4,5', FIFO suffers 9 faults with 3 frames and 10 faults with 4 frames (Belady's Anomaly)! Switch to Optimal (OPT) to evict the page needed farthest in the future."
  },
  {
    id: 'exp07',
    unit: 'Unit 4 — Disk Arm Scheduling Algorithms',
    title: 'Exp 07: FCFS & SSTF (Shortest Seek Time First) Disk Head',
    domain: 'disk',
    defaultAlgo: 'SSTF',
    algos: [
      { id: 'FCFS', label: 'FCFS Disk Scheduling' },
      { id: 'SSTF', label: 'SSTF (Shortest Seek Time First)' }
    ],
    formulas: [
      'Seek Distance = |Target_Cylinder − Current_Head_Cylinder|',
      'Total Head Movement = Σ |C[i+1] − C[i]| (in Cylinders)'
    ],
    theory:
      'Disk seek time is dominated by mechanical arm movement across concentric cylinders (0–199). Starting at cylinder 53, FCFS services requests in arrival order (640 cylinders moved), whereas SSTF greedily picks the closest cylinder next (236 cylinders moved).'
  },
  {
    id: 'exp08',
    unit: 'Unit 4 — Disk Arm Scheduling Algorithms',
    title: 'Exp 08: SCAN (Elevator) & C-SCAN Disk Scheduling',
    domain: 'disk',
    defaultAlgo: 'SCAN',
    algos: [
      { id: 'SCAN', label: 'SCAN (Elevator Bidirectional Sweep)' },
      { id: 'CSCAN', label: 'C-SCAN (Circular One-Way Sweep)' }
    ],
    formulas: [
      'SCAN Sweep (→ 199): Services ascending requests to 199, then reverses',
      'C-SCAN Uniform Wait: Sweeps 53 → 199 → jumps to 0 → services remaining'
    ],
    theory:
      'Like an elevator, SCAN sweeps the disk arm toward cylinder 199 servicing every request along the way before reversing direction. C-SCAN provides more uniform wait times by returning immediately to cylinder 0 and scanning upward again.'
  }
];

/**
 * ============================================================================
 * SUBTLE WEB AUDIO OS KERNEL TICK & PAGE FAULT SYNTHESIZER (MUTED BY DEFAULT)
 * ============================================================================
 */
class KernelAudioSynth {
  constructor() {
    this.ctx = null;
  }

  ensureCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playTick(enabled, freq = 520, isAlert = false) {
    if (!enabled) return;
    this.ensureCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = isAlert ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(isAlert ? 220 : freq, now);
    gain.gain.setValueAtTime(0.018, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
    }
  }
}

/**
 * ============================================================================
 * PURE ALGORITHMIC TIMELINE GENERATORS FOR ALL 4 OS DOMAINS
 * ============================================================================
 */

// 1. CPU Scheduling Simulation (FCFS, Non-Preemptive SJF, Round Robin, Preemptive Priority)
function simulateCpuSchedule(processList, algo, quantum = 2) {
  const procs = processList.map((p) => ({
    ...p,
    rem: p.bt,
    ct: 0,
    tat: 0,
    wt: 0,
    completed: false
  }));

  const n = procs.length;
  const maxTickLimit = 120;
  let time = 0;
  let completedCount = 0;
  const ticks = [];
  const ganttBlocks = [];
  const rrQueue = [];
  const inRrQueue = new Set();
  let currentProc = null;
  let qCounter = 0;
  let contextSwitches = 0;
  let prevRunningId = null;

  // Enqueue initial arrivals at t = 0
  procs
    .filter((p) => p.at === 0)
    .sort((a, b) => a.id.localeCompare(b.id))
    .forEach((p) => {
      rrQueue.push(p);
      inRrQueue.add(p.id);
    });

  while (completedCount < n && time < maxTickLimit) {
    // Add newly arrived processes at current tick (except t=0 already added)
    if (time > 0) {
      procs
        .filter((p) => p.at === time && !p.completed && !inRrQueue.has(p.id))
        .sort((a, b) => a.id.localeCompare(b.id))
        .forEach((p) => {
          rrQueue.push(p);
          inRrQueue.add(p.id);
        });
    }

    const available = procs.filter((p) => p.at <= time && !p.completed);

    if (algo === 'FCFS') {
      if (!currentProc || currentProc.completed) {
        available.sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
        currentProc = available[0] || null;
      }
    } else if (algo === 'SJF') {
      if (!currentProc || currentProc.completed) {
        available.sort((a, b) => a.bt - b.bt || a.at - b.at || a.id.localeCompare(b.id));
        currentProc = available[0] || null;
      }
    } else if (algo === 'PRIORITY') {
      // Preemptive Priority (lower number = higher priority)
      available.sort((a, b) => a.priority - b.priority || a.at - b.at || a.id.localeCompare(b.id));
      currentProc = available[0] || null;
    } else if (algo === 'RR') {
      if (currentProc && !currentProc.completed && qCounter >= quantum) {
        // Quantum expired: push currentProc back to tail of Ready Queue
        rrQueue.push(currentProc);
        inRrQueue.add(currentProc.id);
        currentProc = null;
        qCounter = 0;
      }
      if (!currentProc || currentProc.completed) {
        while (rrQueue.length > 0 && rrQueue[0].completed) {
          const dead = rrQueue.shift();
          inRrQueue.delete(dead.id);
        }
        if (rrQueue.length > 0) {
          currentProc = rrQueue.shift();
          inRrQueue.delete(currentProc.id);
          qCounter = 0;
        } else {
          currentProc = null;
        }
      }
    }

    const activeId = currentProc ? currentProc.id : 'IDLE';
    if (prevRunningId && prevRunningId !== activeId && activeId !== 'IDLE') {
      contextSwitches += 1;
    }
    prevRunningId = activeId;

    // Record Gantt block
    const lastBlock = ganttBlocks[ganttBlocks.length - 1];
    if (lastBlock && lastBlock.id === activeId) {
      lastBlock.end = time + 1;
    } else {
      ganttBlocks.push({
        id: activeId,
        color: currentProc ? currentProc.color : '#64748B',
        start: time,
        end: time + 1
      });
    }

    let traceMsg = '';
    if (currentProc) {
      currentProc.rem -= 1;
      qCounter += 1;
      if (currentProc.rem === 0) {
        currentProc.completed = true;
        currentProc.ct = time + 1;
        currentProc.tat = currentProc.ct - currentProc.at;
        currentProc.wt = Math.max(0, currentProc.tat - currentProc.bt);
        completedCount += 1;
        traceMsg = `t=${time}→${time + 1}: ${currentProc.id} executed & COMPLETED (CT=${currentProc.ct}, TAT=${currentProc.tat}, WT=${currentProc.wt}).`;
        currentProc = null;
        qCounter = 0;
      } else {
        traceMsg = `t=${time}→${time + 1}: CPU executing ${currentProc.id} (${algo}) — ${currentProc.rem} ms burst remaining.`;
      }
    } else {
      traceMsg = `t=${time}→${time + 1}: CPU IDLE (waiting for next process arrival).`;
    }

    const readyIds =
      algo === 'RR'
        ? rrQueue.filter((p) => !p.completed).map((p) => p.id)
        : procs
            .filter((p) => p.at <= time && !p.completed && p.id !== activeId)
            .map((p) => p.id);

    const jobPoolIds = procs.filter((p) => p.at > time && !p.completed).map((p) => p.id);
    const doneIds = procs.filter((p) => p.completed).map((p) => p.id);

    ticks.push({
      time: time + 1,
      running: activeId,
      runningColor: ganttBlocks[ganttBlocks.length - 1].color,
      readyIds,
      jobPoolIds,
      doneIds,
      ganttSnapshot: ganttBlocks.map((b) => ({ ...b })),
      procSnapshot: procs.map((p) => ({ ...p })),
      trace: traceMsg
    });

    time += 1;
  }

  const totalTat = procs.reduce((s, p) => s + p.tat, 0);
  const totalWt = procs.reduce((s, p) => s + p.wt, 0);
  const busyTicks = ticks.filter((tk) => tk.running !== 'IDLE').length;

  return {
    ticks,
    ganttBlocks,
    finalProcs: procs,
    avgTat: (totalTat / n).toFixed(2),
    avgWt: (totalWt / n).toFixed(2),
    cpuUtil: time > 0 ? ((busyTicks / time) * 100).toFixed(1) : '100.0',
    contextSwitches
  };
}

// 2. Banker's Algorithm Step Generator (Safe vs Unsafe State)
function simulateBankers(mode = 'SAFE') {
  const baseRows = [
    { id: 'P0', alloc: [0, 1, 0], max: [7, 5, 3] },
    { id: 'P1', alloc: [2, 0, 0], max: [3, 2, 2] },
    { id: 'P2', alloc: [3, 0, 2], max: [9, 0, 2] },
    { id: 'P3', alloc: [2, 1, 1], max: [2, 2, 2] },
    { id: 'P4', alloc: [0, 0, 2], max: [4, 3, 3] }
  ].map((r) => ({
    ...r,
    need: r.max.map((m, idx) => m - r.alloc[idx]),
    finished: false
  }));

  let work = mode === 'SAFE' ? [3, 3, 2] : [1, 0, 0];
  const steps = [];
  const safeSeq = [];

  steps.push({
    work: [...work],
    checkingId: null,
    grantedId: null,
    unsafeDeadlock: false,
    safeSeq: [],
    rows: baseRows.map((r) => ({ ...r })),
    trace: `Initial Available Work Vector = [${work.join(', ')}]. Scanning processes where Need ≤ Work.`
  });

  let progress = true;
  while (safeSeq.length < baseRows.length && progress) {
    progress = false;
    for (let i = 0; i < baseRows.length; i++) {
      const p = baseRows[i];
      if (p.finished) continue;
      const canRun = p.need.every((nd, j) => nd <= work[j]);
      if (canRun) {
        const prevWork = [...work];
        work = work.map((w, j) => w + p.alloc[j]);
        p.finished = true;
        safeSeq.push(p.id);
        progress = true;
        steps.push({
          work: [...work],
          checkingId: p.id,
          grantedId: p.id,
          unsafeDeadlock: false,
          safeSeq: [...safeSeq],
          rows: baseRows.map((r) => ({ ...r })),
          trace: `${p.id}: Need [${p.need.join(',')}] ≤ Work [${prevWork.join(',')}]. Granted! Released Alloc [${p.alloc.join(',')}] → New Work = [${work.join(',')}].`
        });
      }
    }
  }

  if (safeSeq.length < baseRows.length) {
    steps.push({
      work: [...work],
      checkingId: null,
      grantedId: null,
      unsafeDeadlock: true,
      safeSeq: [...safeSeq],
      rows: baseRows.map((r) => ({ ...r })),
      trace: `UNSAFE / DEADLOCK DETECTED! Remaining processes all require more resources than Available Work [${work.join(', ')}].`
    });
  }

  return steps;
}

// 3. Virtual Memory Page Replacement Simulator (FIFO, LRU, OPT)
function simulatePaging(refString, frameCount, algo) {
  const pages = refString
    .split(/[\s,]+/)
    .map((s) => parseInt(s.trim(), 10))
    .filter((n) => !Number.isNaN(n) && n >= 0 && n <= 99)
    .slice(0, 20);

  const refs = pages.length > 0 ? pages : [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2];
  const frames = Array(frameCount).fill(null);
  const loadOrder = [];
  const lastUsed = new Map();
  let faults = 0;
  let hits = 0;
  const steps = [];

  refs.forEach((page, idx) => {
    const existingSlot = frames.indexOf(page);
    if (existingSlot !== -1) {
      hits += 1;
      lastUsed.set(page, idx);
      steps.push({
        stepIndex: idx,
        page,
        frames: [...frames],
        isHit: true,
        targetSlot: existingSlot,
        evictedPage: null,
        faults,
        hits,
        trace: `Ref #${idx + 1} [Page ${page}]: PAGE HIT in Frame ${existingSlot}! No disk swap required.`
      });
    } else {
      faults += 1;
      let targetSlot = frames.indexOf(null);
      let evictedPage = null;

      if (targetSlot !== -1) {
        frames[targetSlot] = page;
        loadOrder.push(page);
        lastUsed.set(page, idx);
      } else {
        let victimPage = frames[0];
        if (algo === 'FIFO' || algo === 'BELADY_FIFO') {
          victimPage = loadOrder.shift();
        } else if (algo === 'LRU') {
          let oldestUse = Infinity;
          frames.forEach((fPage) => {
            const u = lastUsed.get(fPage) ?? -1;
            if (u < oldestUse) {
              oldestUse = u;
              victimPage = fPage;
            }
          });
        } else if (algo === 'OPT') {
          let farthestNext = -1;
          frames.forEach((fPage) => {
            const nextPos = refs.indexOf(fPage, idx + 1);
            const dist = nextPos === -1 ? Infinity : nextPos;
            if (dist > farthestNext) {
              farthestNext = dist;
              victimPage = fPage;
            }
          });
        }

        evictedPage = victimPage;
        targetSlot = frames.indexOf(victimPage);
        frames[targetSlot] = page;
        loadOrder.push(page);
        lastUsed.set(page, idx);
      }

      steps.push({
        stepIndex: idx,
        page,
        frames: [...frames],
        isHit: false,
        targetSlot,
        evictedPage,
        faults,
        hits,
        trace:
          evictedPage !== null
            ? `Ref #${idx + 1} [Page ${page}]: PAGE FAULT! Evicted Page ${evictedPage} from Frame ${targetSlot} (${algo}).`
            : `Ref #${idx + 1} [Page ${page}]: PAGE FAULT! Loaded into empty Frame ${targetSlot}.`
      });
    }
  });

  return {
    refs,
    steps,
    totalFaults: faults,
    totalHits: hits,
    hitRatio: refs.length > 0 ? ((hits / refs.length) * 100).toFixed(1) : '0.0'
  };
}

// 4. Disk Arm Scheduling Simulator (FCFS, SSTF, SCAN, C-SCAN)
function simulateDiskScheduling(initialHead, requests, algo) {
  const queue = [...requests];
  const order = [initialHead];
  const stepDetails = [];
  let curr = initialHead;
  let totalSeek = 0;

  if (algo === 'FCFS') {
    queue.forEach((cyl) => {
      const dist = Math.abs(cyl - curr);
      totalSeek += dist;
      stepDetails.push({
        from: curr,
        to: cyl,
        seek: dist,
        cumSeek: totalSeek,
        trace: `Head moved ${curr} → ${cyl} (Seek = ${dist} cylinders, Cumulative = ${totalSeek}).`
      });
      curr = cyl;
      order.push(cyl);
    });
  } else if (algo === 'SSTF') {
    const remaining = [...queue];
    while (remaining.length > 0) {
      remaining.sort((a, b) => Math.abs(a - curr) - Math.abs(b - curr));
      const nextCyl = remaining.shift();
      const dist = Math.abs(nextCyl - curr);
      totalSeek += dist;
      stepDetails.push({
        from: curr,
        to: nextCyl,
        seek: dist,
        cumSeek: totalSeek,
        trace: `Closest cylinder to ${curr} is ${nextCyl} (Seek = ${dist}, Cumulative = ${totalSeek}).`
      });
      curr = nextCyl;
      order.push(nextCyl);
    }
  } else if (algo === 'SCAN') {
    const right = queue.filter((c) => c >= curr).sort((a, b) => a - b);
    const left = queue.filter((c) => c < curr).sort((a, b) => b - a);
    const seq = [...right, 199, ...left];
    seq.forEach((cyl) => {
      const dist = Math.abs(cyl - curr);
      totalSeek += dist;
      stepDetails.push({
        from: curr,
        to: cyl,
        seek: dist,
        cumSeek: totalSeek,
        trace:
          cyl === 199
            ? `Elevator reached outer boundary 199, reversing direction (Seek = ${dist}).`
            : `SCAN serviced cylinder ${cyl} from ${curr} (Seek = ${dist}, Total = ${totalSeek}).`
      });
      curr = cyl;
      order.push(cyl);
    });
  } else if (algo === 'CSCAN') {
    const right = queue.filter((c) => c >= curr).sort((a, b) => a - b);
    const left = queue.filter((c) => c < curr).sort((a, b) => a - b);
    const seq = [...right, 199, 0, ...left];
    seq.forEach((cyl) => {
      const dist = Math.abs(cyl - curr);
      totalSeek += dist;
      stepDetails.push({
        from: curr,
        to: cyl,
        seek: dist,
        cumSeek: totalSeek,
        trace:
          cyl === 0 && curr === 199
            ? `C-SCAN circular return jump 199 → 0 (Distance = ${dist}).`
            : `C-SCAN upward sweep serviced cylinder ${cyl} (Seek = ${dist}, Total = ${totalSeek}).`
      });
      curr = cyl;
      order.push(cyl);
    });
  }

  return {
    order,
    stepDetails,
    totalSeek
  };
}

/**
 * ============================================================================
 * HIGH-DPI 60FPS OS KERNEL VISUALIZATION CANVAS RENDERERS
 * ============================================================================
 */
function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawCpuSchedulingCanvas(ctx, w, h, tickData, algo, quantum, animTime, theme, sb) {
  const pad = sb ? 16 : 12;
  const topH = Math.max(135, h * 0.56);
  const ganttTop = topH + 12;
  const ganttH = Math.max(74, h - ganttTop - pad);

  // 3 Pipeline Zones: Ready Queue -> CPU Execution Core -> Terminated
  const colW = (w - pad * 4) / 3;
  const coreX = pad + colW + pad;
  const doneX = coreX + colW + pad;

  // Box 1: Ready Queue (RAM)
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.5;
  roundRect(ctx, pad, pad, colW, topH - pad, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.accent;
  ctx.font = sb ? '800 12px sans-serif' : '800 10.5px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('READY QUEUE (RAM)', pad + 12, pad + 20);

  const readyList = tickData?.readyIds || [];
  const procMap = {};
  (tickData?.procSnapshot || []).forEach((p) => {
    procMap[p.id] = p;
  });

  if (readyList.length === 0) {
    ctx.fillStyle = theme.muted;
    ctx.font = '600 10.5px ui-monospace, monospace';
    ctx.fillText('[Queue Empty]', pad + 12, pad + 46);
  } else {
    readyList.forEach((pid, idx) => {
      const p = procMap[pid];
      const by = pad + 30 + idx * (sb ? 28 : 23);
      if (by + 20 < topH) {
        ctx.fillStyle = p?.color || theme.accent;
        roundRect(ctx, pad + 12, by, colW - 24, sb ? 23 : 19, 6);
        ctx.fill();
        ctx.fillStyle = '#050911';
        ctx.font = sb ? '800 11px ui-monospace, monospace' : '800 10px ui-monospace, monospace';
        ctx.fillText(
          `${pid} • Rem: ${p?.rem ?? 0}ms${algo === 'PRIORITY' ? ` (Prio ${p?.priority})` : ''}`,
          pad + 18,
          by + (sb ? 15 : 13)
        );
      }
    });
  }

  // Box 2: Active CPU Execution Core
  const runningId = tickData?.running || 'IDLE';
  const runningColor = tickData?.runningColor || theme.muted;
  const activeProc = procMap[runningId];

  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = runningId !== 'IDLE' ? runningColor : theme.border;
  ctx.lineWidth = runningId !== 'IDLE' ? 2.5 : 1.5;
  roundRect(ctx, coreX, pad, colW, topH - pad, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.accent;
  ctx.font = sb ? '800 12px sans-serif' : '800 10.5px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    `CPU CORE (${algo}${algo === 'RR' ? ` q=${quantum}` : ''})`,
    coreX + colW / 2,
    pad + 20
  );

  // Pulsing Core Chip
  const pulse = runningId !== 'IDLE' ? Math.sin(animTime * 6) * 3 : 0;
  const chipR = Math.min(colW * 0.28, (topH - pad) * 0.27) + pulse;
  const cx = coreX + colW / 2;
  const cy = pad + (topH - pad) * 0.56;

  ctx.fillStyle = runningId !== 'IDLE' ? runningColor : theme.panelAlt;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(22, chipR), 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = runningId !== 'IDLE' ? '#050911' : theme.muted;
  ctx.font = sb ? '900 16px ui-monospace, monospace' : '900 13px ui-monospace, monospace';
  ctx.fillText(runningId, cx, cy + 4);

  if (activeProc) {
    ctx.fillStyle = theme.text;
    ctx.font = sb ? '700 11px ui-monospace, monospace' : '700 9.5px ui-monospace, monospace';
    ctx.fillText(`Rem: ${activeProc.rem}ms`, cx, topH - 10);
  }

  // Box 3: Terminated / Completed Processes
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.5;
  roundRect(ctx, doneX, pad, colW, topH - pad, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.accentAlt;
  ctx.font = sb ? '800 12px sans-serif' : '800 10.5px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TERMINATED (DONE)', doneX + 12, pad + 20);

  const doneList = tickData?.doneIds || [];
  doneList.forEach((pid, idx) => {
    const p = procMap[pid];
    const by = pad + 30 + idx * (sb ? 28 : 23);
    if (by + 20 < topH) {
      ctx.fillStyle = theme.panelAlt;
      roundRect(ctx, doneX + 12, by, colW - 24, sb ? 23 : 19, 6);
      ctx.fill();
      ctx.fillStyle = p?.color || theme.accentAlt;
      ctx.font = sb ? '800 11px ui-monospace, monospace' : '800 10px ui-monospace, monospace';
      ctx.fillText(
        `✓ ${pid} (CT:${p?.ct} WT:${p?.wt})`,
        doneX + 18,
        by + (sb ? 15 : 13)
      );
    }
  });

  // Bottom Panel: Live Animated Gantt Chart Timeline
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.5;
  roundRect(ctx, pad, ganttTop, w - pad * 2, ganttH, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.accent;
  ctx.font = sb ? '800 12px sans-serif' : '800 10.5px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `LIVE CPU GANTT CHART TIMELINE (t = ${tickData?.time ?? 0} ms)`,
    pad + 12,
    ganttTop + 19
  );

  const blocks = tickData?.ganttSnapshot || [];
  if (blocks.length > 0) {
    const maxEnd = Math.max(12, blocks[blocks.length - 1].end);
    const barX = pad + 14;
    const barY = ganttTop + 28;
    const barW = w - pad * 2 - 28;
    const barH = Math.max(24, ganttH - 48);

    blocks.forEach((blk) => {
      const x1 = barX + (blk.start / maxEnd) * barW;
      const bw = Math.max(14, ((blk.end - blk.start) / maxEnd) * barW);
      ctx.fillStyle = blk.color;
      roundRect(ctx, x1 + 1, barY, bw - 2, barH, 5);
      ctx.fill();

      ctx.fillStyle = '#050911';
      ctx.font = sb ? '900 11px ui-monospace, monospace' : '900 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      if (bw > 18) {
        ctx.fillText(blk.id, x1 + bw / 2, barY + barH / 2 + 3.5);
      }

      // Tick Timestamp Markers
      ctx.fillStyle = theme.muted;
      ctx.font = '700 9px ui-monospace, monospace';
      ctx.fillText(String(blk.start), x1, barY + barH + 12);
    });

    const lastBlk = blocks[blocks.length - 1];
    ctx.fillStyle = theme.accent;
    ctx.font = '800 9.5px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(String(lastBlk.end), barX + barW, barY + barH + 12);
  }
}

function drawBankerCanvas(ctx, w, h, stepData, theme, sb) {
  const pad = sb ? 16 : 12;
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  roundRect(ctx, pad, pad, w - pad * 2, h - pad * 2, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.accent;
  ctx.font = sb ? '800 13px sans-serif' : '800 11px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `BANKER'S RESOURCE ALLOCATION & NEED MATRIX  |  Work = [${(stepData?.work || [3, 3, 2]).join(', ')}]`,
    pad + 14,
    pad + 22
  );

  const rows = stepData?.rows || [];
  const startY = pad + 42;
  const rowH = Math.min(38, (h - pad * 2 - 90) / Math.max(1, rows.length));

  // Column Headers
  ctx.fillStyle = theme.muted;
  ctx.font = sb ? '800 11px ui-monospace, monospace' : '800 9.5px ui-monospace, monospace';
  ctx.fillText('PROC', pad + 18, startY - 6);
  ctx.fillText('ALLOC (A,B,C)', pad + w * 0.2, startY - 6);
  ctx.fillText('MAX (A,B,C)', pad + w * 0.45, startY - 6);
  ctx.fillText('NEED (Max-Alloc)', pad + w * 0.68, startY - 6);

  rows.forEach((r, idx) => {
    const ry = startY + idx * (rowH + 4);
    const isGranted = stepData?.grantedId === r.id;
    ctx.fillStyle = r.finished
      ? 'rgba(16, 185, 129, 0.18)'
      : stepData?.unsafeDeadlock
      ? 'rgba(239, 68, 68, 0.16)'
      : theme.panelAlt;
    ctx.strokeStyle = isGranted ? '#10B981' : theme.border;
    ctx.lineWidth = isGranted ? 2 : 1;
    roundRect(ctx, pad + 12, ry, w - pad * 2 - 24, rowH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = r.finished ? '#10B981' : theme.text;
    ctx.font = sb ? '800 12px ui-monospace, monospace' : '800 10.5px ui-monospace, monospace';
    ctx.fillText(`${r.finished ? '✓ ' : ''}${r.id}`, pad + 20, ry + rowH * 0.62);
    ctx.fillText(`[${r.alloc.join(', ')}]`, pad + w * 0.2, ry + rowH * 0.62);
    ctx.fillText(`[${r.max.join(', ')}]`, pad + w * 0.45, ry + rowH * 0.62);
    ctx.fillStyle = r.finished ? '#10B981' : theme.accent;
    ctx.fillText(`[${r.need.join(', ')}]`, pad + w * 0.68, ry + rowH * 0.62);
  });

  // Safe Sequence Banner at Bottom
  const seqY = h - pad - 34;
  ctx.fillStyle = stepData?.unsafeDeadlock
    ? 'rgba(239, 68, 68, 0.2)'
    : 'rgba(16, 185, 129, 0.16)';
  roundRect(ctx, pad + 12, seqY, w - pad * 2 - 24, 26, 7);
  ctx.fill();

  ctx.fillStyle = stepData?.unsafeDeadlock ? '#EF4444' : '#10B981';
  ctx.font = sb ? '800 12px ui-monospace, monospace' : '800 10.5px ui-monospace, monospace';
  const seqText = stepData?.unsafeDeadlock
    ? '✕ DEADLOCK / UNSAFE STATE: No Safe Sequence Exists!'
    : `SAFE SEQUENCE: < ${
        (stepData?.safeSeq || []).length > 0
          ? stepData.safeSeq.join(' → ')
          : 'Press STEP or RUN to compute...'
      } >`;
  ctx.fillText(seqText, pad + 20, seqY + 17);
}

function drawSemaphoreCanvas(ctx, w, h, syncState, animTime, theme, sb) {
  const pad = sb ? 16 : 12;
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  roundRect(ctx, pad, pad, w - pad * 2, h - pad * 2, 12);
  ctx.fill();
  ctx.stroke();

  const capacity = 6;
  const filled = syncState.bufferCount;
  const emptySem = capacity - filled;
  const fullSem = filled;

  ctx.fillStyle = theme.accent;
  ctx.font = sb ? '800 13px sans-serif' : '800 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    `BOUNDED BUFFER SEMAPHORES:  Mutex = 1  |  Empty = ${emptySem}  |  Full = ${fullSem}`,
    w / 2,
    pad + 24
  );

  // Draw 6 Buffer Slots in Center
  const slotW = Math.min(62, (w - pad * 4) / 8);
  const slotH = sb ? 56 : 46;
  const totalSlotsW = capacity * (slotW + 6) - 6;
  const startX = (w - totalSlotsW) / 2;
  const slotY = h * 0.44;

  for (let i = 0; i < capacity; i++) {
    const sx = startX + i * (slotW + 6);
    const hasItem = i < filled;
    ctx.fillStyle = hasItem ? theme.accentAlt : theme.panelAlt;
    ctx.strokeStyle = hasItem ? theme.accentAlt : theme.border;
    roundRect(ctx, sx, slotY, slotW, slotH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = hasItem ? '#050911' : theme.muted;
    ctx.font = sb ? '800 11px ui-monospace, monospace' : '800 9.5px ui-monospace, monospace';
    ctx.fillText(hasItem ? `ITEM` : `SLOT ${i}`, sx + slotW / 2, slotY + slotH / 2 + 4);
  }

  // Producer & Consumer Status Pills
  const pillY = slotY + slotH + 26;
  ctx.fillStyle = emptySem === 0 ? '#EF4444' : '#38BDF8';
  ctx.font = sb ? '800 12px sans-serif' : '800 10.5px sans-serif';
  ctx.fillText(
    emptySem === 0 ? 'Producer: BLOCKED (wait(Empty))' : `Producer: ACTIVE (Produced ${syncState.produced})`,
    w * 0.28,
    pillY
  );

  ctx.fillStyle = fullSem === 0 ? '#F59E0B' : '#10B981';
  ctx.fillText(
    fullSem === 0 ? 'Consumer: BLOCKED (wait(Full))' : `Consumer: ACTIVE (Consumed ${syncState.consumed})`,
    w * 0.72,
    pillY
  );
}

function drawPagingCanvas(ctx, w, h, pagingSim, stepIdx, algo, theme, sb) {
  const pad = sb ? 16 : 12;
  const step = pagingSim.steps[Math.min(stepIdx, pagingSim.steps.length - 1)];

  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  roundRect(ctx, pad, pad, w - pad * 2, h - pad * 2, 12);
  ctx.fill();
  ctx.stroke();

  // Reference String Strip at Top
  ctx.fillStyle = theme.accent;
  ctx.font = sb ? '800 12px sans-serif' : '800 10.5px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`VIRTUAL PAGE REFERENCE STREAM (${algo}):`, pad + 14, pad + 21);

  const refs = pagingSim.refs;
  const pillW = Math.min(32, (w - pad * 2 - 28) / refs.length - 3);
  refs.forEach((pg, i) => {
    const px = pad + 14 + i * (pillW + 3);
    const isCurr = i === step?.stepIndex;
    const isPast = i < (step?.stepIndex ?? 0);
    ctx.fillStyle = isCurr ? theme.accent : isPast ? theme.panelAlt : theme.bg;
    roundRect(ctx, px, pad + 29, pillW, 24, 5);
    ctx.fill();
    ctx.fillStyle = isCurr ? '#050911' : isPast ? theme.muted : theme.text;
    ctx.font = '800 10.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(pg), px + pillW / 2, pad + 44);
  });

  // Physical RAM Page Frames in Center
  const frames = step?.frames || [null, null, null];
  const frameBoxW = Math.min(130, (w - pad * 3) / frames.length - 10);
  const frameBoxH = sb ? 84 : 68;
  const totalFW = frames.length * (frameBoxW + 12) - 12;
  const startFX = (w - totalFW) / 2;
  const frameY = pad + 72;

  frames.forEach((val, fIdx) => {
    const fx = startFX + fIdx * (frameBoxW + 12);
    const isTarget = step?.targetSlot === fIdx;
    const borderCol = isTarget ? (step.isHit ? '#10B981' : '#EF4444') : theme.border;

    ctx.fillStyle = theme.panelAlt;
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = isTarget ? 2.8 : 1.5;
    roundRect(ctx, fx, frameY, frameBoxW, frameBoxH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = theme.muted;
    ctx.font = '700 9.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`RAM FRAME ${fIdx}`, fx + frameBoxW / 2, frameY + 16);

    ctx.fillStyle = val === null ? theme.muted : isTarget ? borderCol : theme.text;
    ctx.font = sb ? '900 24px ui-monospace, monospace' : '900 20px ui-monospace, monospace';
    ctx.fillText(val === null ? '—' : String(val), fx + frameBoxW / 2, frameY + frameBoxH * 0.68);
  });

  // Live HIT / PAGE FAULT Banner
  if (step) {
    const bannerY = frameY + frameBoxH + 16;
    ctx.fillStyle = step.isHit ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)';
    roundRect(ctx, pad + 14, bannerY, w - pad * 2 - 28, 30, 8);
    ctx.fill();

    ctx.fillStyle = step.isHit ? '#10B981' : '#EF4444';
    ctx.font = sb ? '800 12px ui-monospace, monospace' : '800 10.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      step.isHit
        ? `✓ PAGE HIT! Page ${step.page} found in Frame ${step.targetSlot}`
        : `✕ PAGE FAULT! Loaded Page ${step.page}${
            step.evictedPage !== null ? ` (Evicted Page ${step.evictedPage})` : ''
          }`,
      w / 2,
      bannerY + 19
    );
  }
}

function drawDiskSchedulingCanvas(ctx, w, h, diskSim, stepIdx, algo, theme, sb) {
  const pad = sb ? 16 : 12;
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  roundRect(ctx, pad, pad, w - pad * 2, h - pad * 2, 12);
  ctx.fill();
  ctx.stroke();

  const trackX = pad + 24;
  const trackW = w - pad * 2 - 48;
  const trackY = pad + 44;

  // Cylinder Ruler (0 to 199)
  ctx.fillStyle = theme.accent;
  ctx.font = sb ? '800 12px sans-serif' : '800 10.5px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`DISK CYLINDER TRACK (0 – 199)  |  ALGORITHM: ${algo}`, trackX, pad + 20);

  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(trackX, trackY);
  ctx.lineTo(trackX + trackW, trackY);
  ctx.stroke();

  [0, 50, 100, 150, 199].forEach((tick) => {
    const tx = trackX + (tick / 199) * trackW;
    ctx.fillStyle = theme.muted;
    ctx.font = '700 9.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(tick), tx, trackY - 8);
  });

  // Plot Cumulative Seek Trajectory Path below Ruler
  const visibleOrder = diskSim.order.slice(0, Math.min(stepIdx + 2, diskSim.order.length));
  const chartTop = trackY + 14;
  const chartH = Math.max(70, h - chartTop - pad - 14);
  const maxSteps = Math.max(1, diskSim.order.length - 1);

  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = sb ? 3 : 2.2;
  ctx.beginPath();
  visibleOrder.forEach((cyl, idx) => {
    const px = trackX + (cyl / 199) * trackW;
    const py = chartTop + (idx / maxSteps) * chartH;
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  visibleOrder.forEach((cyl, idx) => {
    const px = trackX + (cyl / 199) * trackW;
    const py = chartTop + (idx / maxSteps) * chartH;
    const isHead = idx === visibleOrder.length - 1;

    ctx.fillStyle = isHead ? '#10B981' : theme.accent;
    ctx.beginPath();
    ctx.arc(px, py, isHead ? 6 : 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.text;
    ctx.font = '800 9.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(cyl), px, py - 8);
  });

  // Animated R/W Head Marker on Top Track
  const currHeadCyl = visibleOrder[visibleOrder.length - 1] ?? 53;
  const headX = trackX + (currHeadCyl / 199) * trackW;
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(headX, trackY, 7, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * ============================================================================
 * MAIN REACT COMPONENT: OSKERNEL LAB VIRTUAL LAB
 * ============================================================================
 */
export default function App() {
  // Persistent Theme, Smartboard Mode & Quick Banner
  const [themeKey, setThemeKey] = useState(() => {
    try {
      const saved = localStorage.getItem('oskernel_theme');
      return saved && OS_THEMES[saved] ? saved : 'kernelCyan';
    } catch {
      return 'kernelCyan';
    }
  });

  const [smartboardMode, setSmartboardMode] = useState(() => {
    try {
      return localStorage.getItem('oskernel_smartboard') === 'true';
    } catch {
      return false;
    }
  });

  const [showQuickBanner, setShowQuickBanner] = useState(() => {
    try {
      return localStorage.getItem('oskernel_banner_dismissed') !== 'true';
    } catch {
      return true;
    }
  });

  // Active Experiment (Start on Exp 02: Round Robin & Preemptive Priority)
  const [activeExpId, setActiveExpId] = useState('exp02');
  const [selectedAlgo, setSelectedAlgo] = useState('RR');

  // Domain 1: CPU Scheduling State
  const [processes, setProcesses] = useState(() =>
    RR_CPU_PROCESSES.map((p) => ({ ...p }))
  );
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [newAt, setNewAt] = useState(4);
  const [newBt, setNewBt] = useState(3);
  const [newPrio, setNewPrio] = useState(1);

  // Domain 3: Virtual Memory Paging State
  const [frameCount, setFrameCount] = useState(3);
  const [pageRefInput, setPageRefInput] = useState('7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2');

  // Domain 4: Disk Scheduling State
  const [initialHead, setInitialHead] = useState(53);
  const [diskRequests] = useState([98, 183, 37, 122, 14, 124, 65, 67]);

  // Domain 2: Producer-Consumer Semaphore State
  const [prodSpeed, setProdSpeed] = useState(2);
  const [consSpeed, setConsSpeed] = useState(1);
  const [syncState, setSyncState] = useState({
    bufferCount: 2,
    produced: 2,
    consumed: 0,
    trace: 'Semaphores initialized: Mutex=1, Empty=4, Full=2.'
  });

  // Playback Controls (RUN, PAUSE, STEP, SPEED)
  const [isRunning, setIsRunning] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);
  const [stepIndex, setStepIndex] = useState(0);

  // Mobile Tab & Instructions Modal & Web Audio
  const [mobileTab, setMobileTab] = useState('visualizer'); // 'visualizer' | 'params' | 'metrics' | 'theory'
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const canvasRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const audioRef = useRef(null);

  if (!audioRef.current) {
    audioRef.current = new KernelAudioSynth();
  }

  useEffect(() => {
    try {
      localStorage.setItem('oskernel_theme', themeKey);
    } catch {
      // Ignore storage errors
    }
  }, [themeKey]);

  useEffect(() => {
    try {
      localStorage.setItem('oskernel_smartboard', String(smartboardMode));
    } catch {
      // Ignore storage errors
    }
  }, [smartboardMode]);

  useEffect(() => {
    return () => audioRef.current?.dispose();
  }, []);

  const theme = OS_THEMES[themeKey] || OS_THEMES.kernelCyan;

  const activeExp = useMemo(
    () => OS_EXPERIMENTS.find((e) => e.id === activeExpId) || OS_EXPERIMENTS[1],
    [activeExpId]
  );

  // Pre-Computed Simulation Models
  const cpuSim = useMemo(
    () => simulateCpuSchedule(processes, selectedAlgo, timeQuantum),
    [processes, selectedAlgo, timeQuantum]
  );

  const bankerSteps = useMemo(
    () => simulateBankers(selectedAlgo === 'UNSAFE' ? 'UNSAFE' : 'SAFE'),
    [selectedAlgo]
  );

  const pagingSim = useMemo(
    () => simulatePaging(pageRefInput, frameCount, selectedAlgo),
    [pageRefInput, frameCount, selectedAlgo]
  );

  const diskSim = useMemo(
    () => simulateDiskScheduling(initialHead, diskRequests, selectedAlgo),
    [initialHead, diskRequests, selectedAlgo]
  );

  const maxStepIndex = useMemo(() => {
    if (activeExp.domain === 'cpu') return Math.max(0, cpuSim.ticks.length - 1);
    if (activeExp.domain === 'banker') return Math.max(0, bankerSteps.length - 1);
    if (activeExp.domain === 'paging') return Math.max(0, pagingSim.steps.length - 1);
    if (activeExp.domain === 'disk') return Math.max(0, diskSim.stepDetails.length - 1);
    return 9999;
  }, [activeExp.domain, cpuSim.ticks.length, bankerSteps.length, pagingSim.steps.length, diskSim.stepDetails.length]);

  // Single Step Advance
  const advanceOneStep = useCallback(() => {
    if (activeExp.domain === 'sync') {
      setSyncState((prev) => {
        const doProduce = Math.random() * (prodSpeed + consSpeed) < prodSpeed;
        if (doProduce) {
          if (prev.bufferCount >= 6) {
            audioRef.current?.playTick(soundOn, 240, true);
            return {
              ...prev,
              trace: 'Buffer FULL (Empty=0): Producer thread blocked on wait(Empty)!'
            };
          }
          const nextCount = prev.bufferCount + 1;
          audioRef.current?.playTick(soundOn, 580, false);
          return {
            bufferCount: nextCount,
            produced: prev.produced + 1,
            consumed: prev.consumed,
            trace: `Producer acquired Mutex, inserted item → Empty=${6 - nextCount}, Full=${nextCount}.`
          };
        } else {
          if (prev.bufferCount <= 0) {
            audioRef.current?.playTick(soundOn, 240, true);
            return {
              ...prev,
              trace: 'Buffer EMPTY (Full=0): Consumer thread blocked on wait(Full)!'
            };
          }
          const nextCount = prev.bufferCount - 1;
          audioRef.current?.playTick(soundOn, 460, false);
          return {
            bufferCount: nextCount,
            produced: prev.produced,
            consumed: prev.consumed + 1,
            trace: `Consumer acquired Mutex, removed item → Empty=${6 - nextCount}, Full=${nextCount}.`
          };
        }
      });
      return;
    }

    setStepIndex((curr) => {
      if (curr >= maxStepIndex) {
        setIsRunning(false);
        return maxStepIndex;
      }
      const next = curr + 1;
      if (activeExp.domain === 'paging') {
        const st = pagingSim.steps[next];
        audioRef.current?.playTick(soundOn, st?.isHit ? 680 : 230, !st?.isHit);
      } else {
        audioRef.current?.playTick(soundOn, 520, false);
      }
      return next;
    });
  }, [activeExp.domain, consSpeed, maxStepIndex, pagingSim.steps, prodSpeed, soundOn]);

  // Auto-Run Timer
  useEffect(() => {
    if (!isRunning) return;
    const intervalMs = Math.max(220, Math.round(780 / simSpeed));
    const timer = window.setInterval(() => {
      advanceOneStep();
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isRunning, simSpeed, advanceOneStep]);

  // Load Syllabus Experiment
  const loadExperiment = (expId) => {
    const exp = OS_EXPERIMENTS.find((e) => e.id === expId) || OS_EXPERIMENTS[0];
    setActiveExpId(exp.id);
    setSelectedAlgo(exp.defaultAlgo);
    setStepIndex(0);
    setIsRunning(true);

    if (exp.id === 'exp01') {
      setProcesses(DEFAULT_CPU_PROCESSES.map((p) => ({ ...p })));
    } else if (exp.id === 'exp02') {
      setProcesses(RR_CPU_PROCESSES.map((p) => ({ ...p })));
      setTimeQuantum(2);
    } else if (exp.domain === 'paging') {
      setFrameCount(exp.defaultFrames || 3);
      setPageRefInput(exp.defaultRefString || '7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2');
    } else if (exp.domain === 'sync') {
      setSyncState({
        bufferCount: 2,
        produced: 2,
        consumed: 0,
        trace: 'Semaphores initialized: Mutex=1, Empty=4, Full=2.'
      });
    }
  };

  // Add Custom CPU Process
  const handleAddProcess = (e) => {
    e.preventDefault();
    if (processes.length >= 6) return;
    const nextNum = processes.length + 1;
    const newProc = {
      id: `P${nextNum}`,
      at: Math.max(0, Math.min(20, Number(newAt) || 0)),
      bt: Math.max(1, Math.min(12, Number(newBt) || 2)),
      priority: Math.max(1, Math.min(5, Number(newPrio) || 1)),
      color: PROCESS_PALETTE[(nextNum - 1) % PROCESS_PALETTE.length]
    };
    setProcesses((prev) => [...prev, newProc]);
    setStepIndex(0);
    setIsRunning(true);
  };

  const handleRemoveLastProcess = () => {
    if (processes.length <= 2) return;
    setProcesses((prev) => prev.slice(0, -1));
    setStepIndex(0);
  };

  // 60fps High-DPI Canvas Render Loop
  useEffect(() => {
    let rafId = 0;
    let animTime = 0;
    let lastTime = performance.now();

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      animTime += dt;

      const canvas = canvasRef.current;
      const wrap = canvasWrapRef.current;
      if (canvas && wrap) {
        const rect = wrap.getBoundingClientRect();
        const width = Math.max(260, Math.floor(rect.width));
        const height = Math.max(220, Math.floor(rect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
          canvas.width = width * dpr;
          canvas.height = height * dpr;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.fillStyle = theme.canvasBg;
          ctx.fillRect(0, 0, width, height);

          if (activeExp.domain === 'cpu') {
            const safeTick = cpuSim.ticks[Math.min(stepIndex, cpuSim.ticks.length - 1)];
            drawCpuSchedulingCanvas(
              ctx,
              width,
              height,
              safeTick,
              selectedAlgo,
              timeQuantum,
              animTime,
              theme,
              smartboardMode
            );
          } else if (activeExp.domain === 'banker') {
            const safeB = bankerSteps[Math.min(stepIndex, bankerSteps.length - 1)];
            drawBankerCanvas(ctx, width, height, safeB, theme, smartboardMode);
          } else if (activeExp.domain === 'sync') {
            drawSemaphoreCanvas(ctx, width, height, syncState, animTime, theme, smartboardMode);
          } else if (activeExp.domain === 'paging') {
            drawPagingCanvas(
              ctx,
              width,
              height,
              pagingSim,
              stepIndex,
              selectedAlgo,
              theme,
              smartboardMode
            );
          } else if (activeExp.domain === 'disk') {
            drawDiskSchedulingCanvas(
              ctx,
              width,
              height,
              diskSim,
              stepIndex,
              selectedAlgo,
              theme,
              smartboardMode
            );
          }

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [
    activeExp.domain,
    bankerSteps,
    cpuSim.ticks,
    diskSim,
    pagingSim,
    selectedAlgo,
    smartboardMode,
    stepIndex,
    syncState,
    theme,
    timeQuantum
  ]);

  // Current Plain-English Live Trace
  const currentTraceText = useMemo(() => {
    if (activeExp.domain === 'cpu') {
      return cpuSim.ticks[Math.min(stepIndex, cpuSim.ticks.length - 1)]?.trace || '';
    }
    if (activeExp.domain === 'banker') {
      return bankerSteps[Math.min(stepIndex, bankerSteps.length - 1)]?.trace || '';
    }
    if (activeExp.domain === 'sync') {
      return syncState.trace;
    }
    if (activeExp.domain === 'paging') {
      return pagingSim.steps[Math.min(stepIndex, pagingSim.steps.length - 1)]?.trace || '';
    }
    if (activeExp.domain === 'disk') {
      return (
        diskSim.stepDetails[Math.min(stepIndex, diskSim.stepDetails.length - 1)]?.trace || ''
      );
    }
    return '';
  }, [activeExp.domain, bankerSteps, cpuSim.ticks, diskSim.stepDetails, pagingSim.steps, stepIndex, syncState.trace]);

  const dismissBanner = () => {
    setShowQuickBanner(false);
    try {
      localStorage.setItem('oskernel_banner_dismissed', 'true');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text
      }}
      className="h-dvh w-screen overflow-hidden flex flex-col font-sans select-none"
    >
      {/* ====================================================================
          TOP HEADER BAR (BRAND, EXECUTION CONTROLS, SMARTBOARD, THEMES, GUIDE)
      ==================================================================== */}
      <header
        style={{
          backgroundColor: theme.panel,
          borderColor: theme.border
        }}
        className="h-14 shrink-0 border-b px-2.5 sm:px-4 flex items-center justify-between gap-2 overflow-hidden"
      >
        {/* Brand Identity */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent
            }}
            className="w-8 h-8 rounded-lg border flex items-center justify-center"
          >
            <Cpu className="w-4 h-4" style={{ color: theme.accent }} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-base font-bold tracking-tight">
                OSKernel Lab
              </span>
              <span
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent
                }}
                className="px-1.5 py-0.2 rounded text-[10px] font-bold hidden sm:inline"
              >
                KERNEL 6.x
              </span>
            </div>
            <div style={{ color: theme.muted }} className="text-[10.5px] hidden md:block">
              Operating Systems, CPU Scheduling &amp; Memory Virtual Lab
            </div>
          </div>
        </div>

        {/* Simulation Execution Controls (RUN / PAUSE / STEP / RESET / SPEED) */}
        <div
          style={{
            backgroundColor: theme.panelAlt,
            borderColor: theme.border
          }}
          className="flex items-center gap-1 p-1 rounded-lg border shrink-0"
        >
          <button
            type="button"
            onClick={() => setIsRunning((r) => !r)}
            style={{
              backgroundColor: isRunning ? theme.accent : '#10B981',
              color: theme.isLight ? '#FFFFFF' : theme.bg
            }}
            className="px-2 sm:px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1"
          >
            {isRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isRunning ? 'Pause' : 'Run'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsRunning(false);
              advanceOneStep();
            }}
            style={{
              backgroundColor: theme.panel,
              color: theme.text
            }}
            className="px-2 py-1 rounded text-[11px] font-bold flex items-center gap-1"
          >
            <StepForward className="w-3 h-3" style={{ color: theme.accent }} />
            <span>Step</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setStepIndex(0);
              setIsRunning(true);
            }}
            title="Reset Simulation Timeline"
            style={{
              backgroundColor: theme.panel,
              color: theme.muted
            }}
            className="p-1.5 rounded text-[11px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Speed Selector (0.5x – 3x) */}
          <div className="hidden md:flex items-center gap-1 pl-1">
            {[0.5, 1, 2, 3].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSimSpeed(spd)}
                style={{
                  backgroundColor: simSpeed === spd ? theme.accentSoft : 'transparent',
                  color: simSpeed === spd ? theme.accent : theme.muted
                }}
                className="px-1.5 py-0.5 rounded font-mono text-[10px] font-bold"
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Right Controls: Smartboard Mode, Themes, Audio, Instructions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSmartboardMode((s) => !s)}
            title="Enlarge process blocks, Gantt chart labels, RAM frames & fonts for classroom smartboards"
            style={{
              backgroundColor: smartboardMode ? theme.accent : theme.panelAlt,
              borderColor: smartboardMode ? theme.accent : theme.border,
              color: smartboardMode ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Smartboard Mode</span>
          </button>

          {/* 4 Lab Theme Swatches */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="hidden sm:flex items-center gap-1 p-1 rounded-lg border"
          >
            {Object.values(OS_THEMES).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeKey(t.id)}
                title={t.name}
                style={{
                  backgroundColor: t.isLight ? '#FFFFFF' : t.accent,
                  borderColor: t.isLight ? '#0284C7' : 'transparent',
                  outline: themeKey === t.id ? `2px solid ${theme.text}` : 'none'
                }}
                className="w-4 h-4 rounded-xs border transition-transform hover:scale-110"
              />
            ))}
          </div>

          {/* Web Audio Kernel Tick Feedback (Muted by Default) */}
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            title="Toggle Context Switch & Page Fault Audio Tick"
            style={{
              backgroundColor: soundOn ? theme.accentSoft : theme.panelAlt,
              borderColor: soundOn ? theme.accent : theme.border,
              color: soundOn ? theme.accent : theme.muted
            }}
            className="p-1.5 rounded-lg border hidden sm:flex"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Built-In Instructions Button */}
          <button
            type="button"
            onClick={() => setInstructionsOpen(true)}
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent,
              color: theme.accent
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Instructions</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          MOBILE / TABLET TAB SWITCHER (<lg SCREENS ONLY)
      ==================================================================== */}
      <nav
        style={{
          backgroundColor: theme.panelAlt,
          borderColor: theme.border
        }}
        className="lg:hidden shrink-0 border-b px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {[
          { id: 'visualizer', label: '1. OS Visualizer', icon: Cpu },
          { id: 'params', label: '2. Labs & Params', icon: Sliders },
          { id: 'metrics', label: '3. Gantt & Metrics', icon: Activity },
          { id: 'theory', label: '4. Theory & Formulas', icon: BookOpen }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              style={{
                backgroundColor: active ? theme.accent : theme.panel,
                color: active ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text,
                borderColor: active ? theme.accent : theme.border
              }}
              className="py-1.5 px-1 rounded-md border text-[11px] font-bold flex items-center justify-center gap-1 truncate"
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
          MAIN 3-ZONE VIRTUAL LAB WORKSPACE
      ==================================================================== */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* ==================================================================
            ZONE 1: LEFT SYLLABUS EXPERIMENTS & INTERACTIVE OS PARAMETERS
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'params' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-80 xl:w-92 shrink-0 border-r flex-col overflow-hidden`}
        >
          {/* Algorithm Variant & Interactive Parameter Deck */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="p-3 border-b shrink-0 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span
                className="text-xs font-bold flex items-center gap-1.5"
                style={{ color: theme.accent }}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Algorithm &amp; Kernel Parameters</span>
              </span>
            </div>

            {/* Algorithm Selector Buttons */}
            <div className="space-y-1">
              {activeExp.algos.map((al) => {
                const isSel = selectedAlgo === al.id;
                return (
                  <button
                    key={al.id}
                    type="button"
                    onClick={() => {
                      setSelectedAlgo(al.id);
                      setStepIndex(0);
                      setIsRunning(true);
                    }}
                    style={{
                      backgroundColor: isSel ? theme.accent : theme.panel,
                      borderColor: isSel ? theme.accent : theme.border,
                      color: isSel ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center justify-between"
                  >
                    <span>{al.label}</span>
                    {isSel && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>

            {/* CPU Scheduling Controls: Time Quantum & Add/Remove Process */}
            {activeExp.domain === 'cpu' && (
              <div className="space-y-2 pt-1">
                {selectedAlgo === 'RR' && (
                  <div
                    style={{
                      backgroundColor: theme.panel,
                      borderColor: theme.border
                    }}
                    className="p-2 rounded-lg border"
                  >
                    <div className="flex justify-between text-[11px] font-bold mb-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" style={{ color: theme.accent }} />
                        <span>Time Quantum (q)</span>
                      </span>
                      <span style={{ color: theme.accent }}>{timeQuantum} ms</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      value={timeQuantum}
                      onChange={(e) => {
                        setTimeQuantum(Number(e.target.value));
                        setStepIndex(0);
                        setIsRunning(true);
                      }}
                      className="w-full accent-sky-400"
                    />
                  </div>
                )}

                {/* Add Custom Process Form */}
                <form
                  onSubmit={handleAddProcess}
                  style={{
                    backgroundColor: theme.panel,
                    borderColor: theme.border
                  }}
                  className="p-2 rounded-lg border space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[10.5px] font-bold">
                    <span>Add Process (P{processes.length + 1})</span>
                    {processes.length > 2 && (
                      <button
                        type="button"
                        onClick={handleRemoveLastProcess}
                        className="text-red-400 flex items-center gap-0.5 hover:underline"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove Last</span>
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-[10px]">
                    <label className="flex flex-col">
                      <span style={{ color: theme.muted }}>Arrival</span>
                      <input
                        type="number"
                        min={0}
                        max={15}
                        value={newAt}
                        onChange={(e) => setNewAt(e.target.value)}
                        style={{
                          backgroundColor: theme.panelAlt,
                          borderColor: theme.border
                        }}
                        className="px-1.5 py-1 rounded border font-mono"
                      />
                    </label>
                    <label className="flex flex-col">
                      <span style={{ color: theme.muted }}>Burst</span>
                      <input
                        type="number"
                        min={1}
                        max={12}
                        value={newBt}
                        onChange={(e) => setNewBt(e.target.value)}
                        style={{
                          backgroundColor: theme.panelAlt,
                          borderColor: theme.border
                        }}
                        className="px-1.5 py-1 rounded border font-mono"
                      />
                    </label>
                    <label className="flex flex-col">
                      <span style={{ color: theme.muted }}>Priority</span>
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={newPrio}
                        onChange={(e) => setNewPrio(e.target.value)}
                        style={{
                          backgroundColor: theme.panelAlt,
                          borderColor: theme.border
                        }}
                        className="px-1.5 py-1 rounded border font-mono"
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={processes.length >= 6}
                    style={{
                      backgroundColor: theme.accentSoft,
                      color: theme.accent
                    }}
                    className="w-full py-1 rounded text-[11px] font-bold flex items-center justify-center gap-1 disabled:opacity-40"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Process to Queue</span>
                  </button>
                </form>
              </div>
            )}

            {/* Virtual Memory Paging Controls: RAM Frame Count & Page Reference String */}
            {activeExp.domain === 'paging' && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border
                }}
                className="p-2 rounded-lg border space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">RAM Frames:</span>
                  <div className="flex gap-1">
                    {[3, 4, 5].map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => {
                          setFrameCount(cnt);
                          setStepIndex(0);
                          setIsRunning(true);
                        }}
                        style={{
                          backgroundColor: frameCount === cnt ? theme.accent : theme.panelAlt,
                          color:
                            frameCount === cnt
                              ? theme.isLight
                                ? '#FFFFFF'
                                : theme.bg
                              : theme.text
                        }}
                        className="px-2.5 py-0.5 rounded font-mono font-bold text-[11px]"
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ color: theme.muted }} className="text-[10px] font-bold mb-1">
                    Page Reference String:
                  </div>
                  <input
                    type="text"
                    value={pageRefInput}
                    onChange={(e) => {
                      setPageRefInput(e.target.value);
                      setStepIndex(0);
                    }}
                    style={{
                      backgroundColor: theme.panelAlt,
                      borderColor: theme.border,
                      color: theme.text
                    }}
                    className="w-full px-2 py-1 rounded border font-mono text-[10.5px]"
                  />
                </div>
              </div>
            )}

            {/* Producer-Consumer Semaphore Speed Sliders */}
            {activeExp.domain === 'sync' && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border
                }}
                className="p-2 rounded-lg border space-y-1.5 text-[11px]"
              >
                <div className="flex justify-between font-bold">
                  <span className="flex items-center gap-1">
                    <Lock className="w-3 h-3 text-sky-400" />
                    <span>Producer Rate</span>
                  </span>
                  <span>{prodSpeed}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={prodSpeed}
                  onChange={(e) => setProdSpeed(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between font-bold">
                  <span className="flex items-center gap-1">
                    <Unlock className="w-3 h-3 text-emerald-400" />
                    <span>Consumer Rate</span>
                  </span>
                  <span>{consSpeed}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={consSpeed}
                  onChange={(e) => setConsSpeed(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            )}

            {/* Disk Scheduling Initial Head Position Slider */}
            {activeExp.domain === 'disk' && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border
                }}
                className="p-2 rounded-lg border text-[11px]"
              >
                <div className="flex justify-between font-bold mb-1">
                  <span className="flex items-center gap-1">
                    <HardDrive className="w-3 h-3" style={{ color: theme.accent }} />
                    <span>Initial R/W Head Cylinder</span>
                  </span>
                  <span style={{ color: theme.accent }}>{initialHead}</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={180}
                  value={initialHead}
                  onChange={(e) => {
                    setInitialHead(Number(e.target.value));
                    setStepIndex(0);
                    setIsRunning(true);
                  }}
                  className="w-full"
                />
              </div>
            )}
          </div>

          {/* 8 Pre-Built Operating Systems Syllabus Labs */}
          <div
            style={{ borderColor: theme.border, color: theme.muted }}
            className="px-3 py-1.5 border-b text-[10.5px] font-bold flex items-center justify-between shrink-0"
          >
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>OS SYLLABUS LABS (8)</span>
            </span>
            <span>4 UNITS</span>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {OS_EXPERIMENTS.map((exp, idx) => {
              const isSelected = exp.id === activeExpId;
              const showUnitHeader =
                idx === 0 || OS_EXPERIMENTS[idx - 1].unit !== exp.unit;
              return (
                <React.Fragment key={exp.id}>
                  {showUnitHeader && (
                    <div
                      style={{ color: theme.accent }}
                      className="text-[10.5px] font-extrabold uppercase tracking-wider pt-1 px-1"
                    >
                      {exp.unit}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      loadExperiment(exp.id);
                      setMobileTab('visualizer');
                    }}
                    style={{
                      backgroundColor: isSelected ? theme.accentSoft : theme.panelAlt,
                      borderColor: isSelected ? theme.accent : theme.border,
                      color: isSelected ? theme.accent : theme.text
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl border transition-colors flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-bold leading-snug">{exp.title}</span>
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </aside>

        {/* ==================================================================
            ZONE 2: CENTER 60FPS OS KERNEL VISUALIZER + CALCULATION TABLE
        ================================================================== */}
        <main
          className={`${
            mobileTab === 'visualizer' || mobileTab === 'metrics' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden`}
        >
          {/* Active Experiment Banner */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="shrink-0 border-b px-3 py-1.5 flex items-center justify-between gap-2 text-xs"
          >
            <div className="font-bold truncate" style={{ color: theme.accent }}>
              {activeExp.title}
            </div>
            <div className="font-mono text-[10.5px] shrink-0" style={{ color: theme.accentAlt }}>
              Step {Math.min(stepIndex + 1, maxStepIndex + 1)} / {maxStepIndex + 1}
            </div>
          </div>

          {/* 60fps High-DPI OS Visualization Canvas */}
          <div
            ref={canvasWrapRef}
            className={`${
              mobileTab === 'metrics' ? 'hidden lg:block' : 'block'
            } relative flex-1 min-h-0 overflow-hidden`}
          >
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Dismissible Classroom Quick-Start Banner */}
            {showQuickBanner && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.accent
                }}
                className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-xl px-3 py-2 rounded-xl border shadow-lg flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Cpu className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                  <span className="truncate">
                    Adjust <strong>Time Quantum (q)</strong>, switch algorithms, or click{' '}
                    <strong>Step</strong> to trace every kernel tick!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={dismissBanner}
                  style={{ color: theme.muted }}
                  className="p-1 rounded hover:opacity-80 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Live Process Calculation Table / Frame Matrix / Disk Seek Log */}
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className={`${
              mobileTab === 'metrics' ? 'flex-1' : 'hidden lg:flex h-48'
            } shrink-0 border-t flex-col overflow-hidden`}
          >
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="h-8 shrink-0 border-b px-3 flex items-center justify-between text-[11px] font-bold"
            >
              <span style={{ color: theme.accent }}>
                {activeExp.domain === 'cpu'
                  ? 'PCB Process Metrics Table (AT, BT, CT, TAT, WT)'
                  : activeExp.domain === 'paging'
                  ? 'Page Reference & RAM Frame Fault Log'
                  : activeExp.domain === 'disk'
                  ? 'Disk Cylinder Head Movement Log'
                  : 'Kernel Synchronization & Resource State'}
              </span>
              <span style={{ color: theme.muted }} className="font-mono text-[10px]">
                {selectedAlgo}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto font-mono text-[11px]">
              {activeExp.domain === 'cpu' && (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: theme.panelAlt,
                        borderColor: theme.border,
                        color: theme.muted
                      }}
                      className="border-b text-[10px] sticky top-0"
                    >
                      <th className="py-1 px-2.5">PID</th>
                      <th className="py-1 px-2">Arrival (AT)</th>
                      <th className="py-1 px-2">Burst (BT)</th>
                      <th className="py-1 px-2">Priority</th>
                      <th className="py-1 px-2">Completion (CT)</th>
                      <th className="py-1 px-2">Turnaround (TAT)</th>
                      <th className="py-1 px-2">Waiting (WT)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: theme.border }}>
                    {(
                      cpuSim.ticks[Math.min(stepIndex, cpuSim.ticks.length - 1)]?.procSnapshot ||
                      cpuSim.finalProcs
                    ).map((p) => (
                      <tr key={p.id} style={{ borderColor: theme.border }}>
                        <td className="py-1 px-2.5 font-bold" style={{ color: p.color }}>
                          {p.id}
                        </td>
                        <td className="py-1 px-2">{p.at} ms</td>
                        <td className="py-1 px-2">{p.bt} ms</td>
                        <td className="py-1 px-2">{p.priority}</td>
                        <td className="py-1 px-2 font-bold">
                          {p.completed ? `${p.ct} ms` : '—'}
                        </td>
                        <td className="py-1 px-2" style={{ color: theme.accent }}>
                          {p.completed ? `${p.tat} ms` : '—'}
                        </td>
                        <td className="py-1 px-2" style={{ color: theme.accentAlt }}>
                          {p.completed ? `${p.wt} ms` : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {activeExp.domain === 'paging' && (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: theme.panelAlt,
                        borderColor: theme.border,
                        color: theme.muted
                      }}
                      className="border-b text-[10px] sticky top-0"
                    >
                      <th className="py-1 px-2.5">Step</th>
                      <th className="py-1 px-2">Page Ref</th>
                      <th className="py-1 px-2">RAM Frames</th>
                      <th className="py-1 px-2">Outcome</th>
                      <th className="py-1 px-2">Evicted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: theme.border }}>
                    {pagingSim.steps.slice(0, stepIndex + 1).map((st) => (
                      <tr key={st.stepIndex} style={{ borderColor: theme.border }}>
                        <td className="py-1 px-2.5">#{st.stepIndex + 1}</td>
                        <td className="py-1 px-2 font-bold" style={{ color: theme.accent }}>
                          Page {st.page}
                        </td>
                        <td className="py-1 px-2">
                          [{st.frames.map((f) => (f === null ? '—' : f)).join(' | ')}]
                        </td>
                        <td
                          className="py-1 px-2 font-bold"
                          style={{ color: st.isHit ? '#10B981' : '#EF4444' }}
                        >
                          {st.isHit ? 'HIT' : 'PAGE FAULT'}
                        </td>
                        <td className="py-1 px-2">
                          {st.evictedPage !== null ? `Page ${st.evictedPage}` : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {activeExp.domain === 'disk' && (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: theme.panelAlt,
                        borderColor: theme.border,
                        color: theme.muted
                      }}
                      className="border-b text-[10px] sticky top-0"
                    >
                      <th className="py-1 px-2.5">Move #</th>
                      <th className="py-1 px-2">From Cylinder</th>
                      <th className="py-1 px-2">To Cylinder</th>
                      <th className="py-1 px-2">Seek Distance</th>
                      <th className="py-1 px-2">Cumulative Seek</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: theme.border }}>
                    {diskSim.stepDetails.slice(0, stepIndex + 1).map((mv, i) => (
                      <tr key={`${mv.from}-${mv.to}-${i}`} style={{ borderColor: theme.border }}>
                        <td className="py-1 px-2.5">#{i + 1}</td>
                        <td className="py-1 px-2">{mv.from}</td>
                        <td className="py-1 px-2 font-bold" style={{ color: theme.accent }}>
                          {mv.to}
                        </td>
                        <td className="py-1 px-2">{mv.seek} cyl</td>
                        <td className="py-1 px-2 font-bold" style={{ color: theme.accentAlt }}>
                          {mv.cumSeek} cyl
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {(activeExp.domain === 'banker' || activeExp.domain === 'sync') && (
                <div className="p-3 space-y-1.5 text-xs">
                  <div className="font-bold" style={{ color: theme.accent }}>
                    Live Kernel Trace Log:
                  </div>
                  <p style={{ color: theme.text }}>{currentTraceText}</p>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* ==================================================================
            ZONE 3: RIGHT LIVE METRICS + "HOW IT WORKS & OS FORMULAS"
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'theory' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-80 xl:w-96 shrink-0 border-l flex-col overflow-hidden`}
        >
          {/* Real-Time OS Performance Metrics */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="p-3 border-b shrink-0 space-y-2"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: theme.accent }}>
              <Activity className="w-3.5 h-3.5" />
              <span>Real-Time OS Performance Metrics</span>
            </div>

            {activeExp.domain === 'cpu' && (
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
                <div
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    AVG TURNAROUND
                  </div>
                  <div className="font-bold text-sm" style={{ color: theme.accent }}>
                    {cpuSim.avgTat} ms
                  </div>
                </div>
                <div
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    AVG WAITING TIME
                  </div>
                  <div className="font-bold text-sm" style={{ color: theme.accentAlt }}>
                    {cpuSim.avgWt} ms
                  </div>
                </div>
                <div
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    CPU UTILIZATION
                  </div>
                  <div className="font-bold">{cpuSim.cpuUtil}%</div>
                </div>
                <div
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    CONTEXT SWITCHES
                  </div>
                  <div className="font-bold">{cpuSim.contextSwitches}</div>
                </div>
              </div>
            )}

            {activeExp.domain === 'paging' && (
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
                <div
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    TOTAL PAGE FAULTS
                  </div>
                  <div className="font-bold text-sm text-red-400">
                    {pagingSim.totalFaults} / {pagingSim.refs.length}
                  </div>
                </div>
                <div
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    PAGE HIT RATIO
                  </div>
                  <div className="font-bold text-sm" style={{ color: theme.accentAlt }}>
                    {pagingSim.hitRatio}%
                  </div>
                </div>
              </div>
            )}

            {activeExp.domain === 'disk' && (
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
                <div
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    TOTAL HEAD SEEK
                  </div>
                  <div className="font-bold text-sm" style={{ color: theme.accent }}>
                    {diskSim.totalSeek} cyl
                  </div>
                </div>
                <div
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="p-2 rounded-lg border"
                >
                  <div style={{ color: theme.muted }} className="text-[9.5px]">
                    AVG SEEK / REQ
                  </div>
                  <div className="font-bold text-sm" style={{ color: theme.accentAlt }}>
                    {(diskSim.totalSeek / diskRequests.length).toFixed(1)} cyl
                  </div>
                </div>
              </div>
            )}

            {(activeExp.domain === 'banker' || activeExp.domain === 'sync') && (
              <div
                style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                className="p-2.5 rounded-lg border font-mono text-[11px]"
              >
                <div style={{ color: theme.muted }} className="text-[9.5px]">
                  ACTIVE SYNCHRONIZATION STATUS
                </div>
                <div className="font-bold pt-0.5" style={{ color: theme.accentAlt }}>
                  {activeExp.domain === 'banker'
                    ? selectedAlgo === 'SAFE'
                      ? 'SAFE STATE VERIFIED ✓'
                      : 'DEADLOCK RISK DETECTED ✕'
                    : `Mutex=1 | Empty=${6 - syncState.bufferCount} | Full=${syncState.bufferCount}`}
                </div>
              </div>
            )}
          </div>

          {/* Plain-English Live Step Trace + Theory & OS Equations */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {/* Live Step Trace Box */}
            <div
              style={{
                backgroundColor: theme.accentSoft,
                borderColor: theme.accent
              }}
              className="p-2.5 rounded-xl border space-y-1"
            >
              <div className="text-[10.5px] font-extrabold uppercase" style={{ color: theme.accent }}>
                What Just Happened (Live Trace)
              </div>
              <p className={`leading-snug font-medium ${smartboardMode ? 'text-xs' : 'text-[11px]'}`}>
                {currentTraceText}
              </p>
            </div>

            {/* Algorithm Working Principle */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: theme.accent }}>
                <BookOpen className="w-3.5 h-3.5" />
                <span>How It Works (OS Concept)</span>
              </div>
              <p
                style={{ color: theme.muted }}
                className={`leading-relaxed ${smartboardMode ? 'text-xs' : 'text-[11.5px]'}`}
              >
                {activeExp.theory}
              </p>
            </div>

            {/* Key OS Equations */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="p-2.5 rounded-xl border font-mono text-[10.5px] space-y-1.5"
            >
              <div style={{ color: theme.muted }} className="font-sans font-bold text-[10px]">
                KEY OPERATING SYSTEMS FORMULAS
              </div>
              {activeExp.formulas.map((f) => (
                <div key={f} className="font-bold leading-snug">
                  {f}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* ====================================================================
          BUILT-IN "? INSTRUCTIONS / LAB GUIDE" MODAL
      ==================================================================== */}
      {instructionsOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="w-full max-w-2xl max-h-[88dvh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-b flex items-center justify-between shrink-0"
            >
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" style={{ color: theme.accent }} />
                <span className="text-sm sm:text-base font-bold">
                  OSKernel Lab — Teacher &amp; Student Lab Guide
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="p-1.5 rounded-lg border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 text-xs sm:text-sm leading-relaxed">
              {[
                {
                  title: '1. Select Any of the 8 Operating Systems Syllabus Labs',
                  body: 'Pick an experiment from the left Syllabus menu (or tap "2. Labs & Params" on phones) across 4 core OS units: CPU Scheduling (FCFS, SJF, Round Robin, Priority), Deadlock & Synchronization (Banker’s Algorithm & Semaphores), Virtual Memory Paging (FIFO, LRU, OPT, Belady’s Anomaly), and Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN).'
                },
                {
                  title: '2. Control Execution with Run, Pause, Step & Speed (0.5x–3x)',
                  body: 'Use the top execution bar to run continuously or click "Step" to advance one CPU clock tick, one Banker resource check, one page reference, or one disk cylinder seek at a time.'
                },
                {
                  title: '3. Customize Time Quantum, Add Processes, or Change RAM Frames',
                  body: 'In CPU Scheduling labs, drag the Time Quantum slider (1–6 ms) or add custom processes with Arrival, Burst, and Priority values. In Paging labs, switch between 3, 4, or 5 RAM frames or enter your own page reference string.'
                },
                {
                  title: '4. Read Live Gantt Charts, PCB Tables & Performance Metrics',
                  body: 'Watch the multi-colored Gantt chart build in real time alongside exact Completion (CT), Turnaround (TAT), Waiting (WT), Page Fault Ratio, and Total Cylinder Head Seek metrics.'
                },
                {
                  title: '5. Classroom Smartboard Mode & Daylight Theme',
                  body: 'Click "Smartboard Mode" in the top bar to enlarge process blocks, Gantt chart labels, and RAM frames, and select the white swatch for "Classroom Whiteboard Light" on lecture-hall projectors.'
                }
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="p-3.5 rounded-xl border space-y-1"
                >
                  <div className="font-bold" style={{ color: theme.accent }}>
                    {item.title}
                  </div>
                  <p style={{ color: theme.muted }}>{item.body}</p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-t flex items-center justify-between shrink-0"
            >
              <div style={{ color: theme.muted }} className="text-xs flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Responsive across Phones, Laptops &amp; Classroom Smartboards</span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.accent,
                  color: theme.isLight ? '#FFFFFF' : theme.bg
                }}
                className="px-4 py-2 rounded-lg text-xs font-bold"
              >
                Start OS Kernel Lab
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}