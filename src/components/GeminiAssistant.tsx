import React, { useMemo, useRef, useState } from 'react';
import { requestCopilotAnswer, sanitizeQuestion, type AIResponse } from '../services/aiClient';
import {
  AlertTriangle,
  Bot,
  Brain,
  CheckCircle2,
  Clock3,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useStadium } from '../context/StadiumContext';

interface GeminiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}


type Message = {
  sender: 'user' | 'ai';
  text: string;
  data?: AIResponse;
};

const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value));

export const GeminiAssistant: React.FC<GeminiAssistantProps> = ({ isOpen, onClose }) => {
  const {
    mockAiMode,
    stadiumState,
    zones,
    gates,
    parkingZones,
    incidents,
    staff,
    maintenanceItems,
    sustainability,
  } = useStadium();

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: 'FIFA 2026 Stadium Operations Copilot online. Ask me about gates, crowd, parking, security, evacuation, staff, maintenance, weather or sustainability.',
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'Which gate is congested?',
    'Which sector has highest occupancy?',
    'Where should we redirect spectators?',
    'Show active security incidents',
    'Which parking lot has space?',
    'Create an evacuation plan',
    'Do we have enough staff?',
    'Which equipment needs maintenance?',
    'Explain stadium health score',
    'Give sustainability status',
  ];

  const operationalSnapshot = useMemo(() => {
    const mostCongestedGate = [...gates].sort((a, b) => b.queueLength - a.queueLength)[0];
    const bestAlternativeGate = [...gates]
      .filter((gate) => gate.status === 'open' && gate.id !== mostCongestedGate?.id)
      .sort((a, b) => a.queueLength - b.queueLength)[0];
    const busiestZone = [...zones].sort(
      (a, b) => b.crowdCount / b.capacity - a.crowdCount / a.capacity,
    )[0];
    const availableParking = [...parkingZones].sort(
      (a, b) => b.capacity - b.occupied - (a.capacity - a.occupied),
    )[0];
    const activeIncidents = incidents.filter((incident) => incident.status !== 'resolved');
    const staffShortage = staff.reduce((total, category) => total + category.shortage, 0);
    const criticalMaintenance = maintenanceItems
      .filter((item) => item.status !== 'operational' || item.priority === 'critical')
      .sort((a, b) => a.health - b.health)[0];

    return {
      mostCongestedGate,
      bestAlternativeGate,
      busiestZone,
      availableParking,
      activeIncidents,
      staffShortage,
      criticalMaintenance,
    };
  }, [gates, incidents, maintenanceItems, parkingZones, staff, zones]);

  const makeOfflineAnswer = (question: string): AIResponse => {
    const query = question.toLowerCase();
    const {
      mostCongestedGate,
      bestAlternativeGate,
      busiestZone,
      availableParking,
      activeIncidents,
      staffShortage,
      criticalMaintenance,
    } = operationalSnapshot;

    if (/gate|queue|congest|entry|turnstile|scanner/.test(query)) {
      const risk = clamp(Math.round((mostCongestedGate.queueLength / 200) * 100));
      return {
        summary: `${mostCongestedGate.name} is the most congested gate with ${mostCongestedGate.queueLength} spectators in queue and an estimated ${mostCongestedGate.waitTime}-minute wait.`,
        riskScore: risk,
        recommendation: `Redirect spectators from ${mostCongestedGate.name} to ${bestAlternativeGate.name}. ${bestAlternativeGate.name} currently has only ${bestAlternativeGate.queueLength} people in queue and ${bestAlternativeGate.throughput} people/min throughput. Deploy 4 volunteers between both approach corridors and activate mobile signage.`,
        outcome: `Expected queue reduction at ${mostCongestedGate.name}: 35–45% within 10 minutes.`,
        requiredStaff: '4 Volunteers, 2 Gate Operators, 1 Security Supervisor',
        timeEstimate: '8–12 minutes',
        confidence: 96,
        warning: `Do not redirect more than 45% at once; continuously monitor ${bestAlternativeGate.name} pressure.`,
      };
    }

    if (/crowd|sector|stand|occupancy|density|spectator/.test(query)) {
      const occupancy = Math.round((busiestZone.crowdCount / busiestZone.capacity) * 100);
      return {
        summary: `${busiestZone.name} has the highest occupancy at ${occupancy}% (${busiestZone.crowdCount.toLocaleString()} of ${busiestZone.capacity.toLocaleString()}).`,
        riskScore: clamp(Math.max(busiestZone.riskScore, occupancy - 25)),
        recommendation: `Pause additional inflow to ${busiestZone.name}, route new arrivals through ${busiestZone.exits.join(' and ')}, and deploy stewards at stairs, concessions and restroom intersections.`,
        outcome: 'Reduce local density below 85% and improve circulation around the sector.',
        requiredStaff: '8 Volunteers, 4 Security Guards, 1 Zone Supervisor',
        timeEstimate: '10 minutes',
        confidence: 95,
        warning: 'Avoid counter-flow movement through narrow concourse corridors.',
      };
    }

    if (/parking|car|vehicle|lot|traffic/.test(query)) {
      const available = availableParking.capacity - availableParking.occupied;
      return {
        summary: `${availableParking.name} currently has the highest available capacity with ${available.toLocaleString()} open spaces.`,
        riskScore: availableParking.status === 'full' ? 82 : availableParking.status === 'moderately-congested' ? 48 : 22,
        recommendation: `Redirect incoming public vehicles to ${availableParking.name}. Update variable-message signs, navigation feeds and deploy coordinators at the final junction.`,
        outcome: 'Reduce approach-road congestion and balance parking utilization across lots.',
        requiredStaff: '5 Parking Coordinators, 2 Traffic Security Officers',
        timeEstimate: '12–15 minutes',
        confidence: 93,
        warning: 'Keep team-bus, emergency and accessible lanes protected from public vehicle diversion.',
      };
    }

    if (/incident|security|fight|threat|suspicious|cctv/.test(query)) {
      const incidentList = activeIncidents.length
        ? activeIncidents.map((item) => `${item.category} at ${item.location}`).join('; ')
        : 'No unresolved incidents';
      const highest = activeIncidents.find((item) => item.severity === 'critical')
        ?? activeIncidents.find((item) => item.severity === 'high');
      return {
        summary: `${activeIncidents.length} active incident(s): ${incidentList}.`,
        riskScore: highest?.severity === 'critical' ? 95 : highest?.severity === 'high' ? 72 : activeIncidents.length ? 45 : 8,
        recommendation: highest
          ? `Prioritize ${highest.category} at ${highest.location}. Maintain CCTV tracking, preserve a responder corridor and assign a command supervisor until resolution.`
          : 'Continue normal CCTV patrol and maintain response teams at readiness level one.',
        outcome: 'Faster incident containment with minimal disruption to spectator flow.',
        requiredStaff: highest ? '6 Security Officers, 1 Supervisor, Medical standby' : 'Normal patrol allocation',
        timeEstimate: highest ? '3–8 minutes' : 'Continuous',
        confidence: 97,
        warning: highest ? 'Do not close multiple adjacent exits unless command authorizes it.' : 'No immediate critical warning.',
      };
    }

    if (/evac|emergency|fire|stampede|exit|clearance/.test(query)) {
      const recommendedExits = stadiumState.emergencyState.active
        ? stadiumState.emergencyState.recommendedExits.join(', ')
        : 'Gates 6–12 and all safe concourse tunnels';
      return {
        summary: stadiumState.emergencyState.active
          ? `Emergency protocol ${stadiumState.emergencyState.protocolCode} is active.`
          : 'No emergency is active. A precautionary evacuation plan has been generated.',
        riskScore: stadiumState.emergencyState.active ? 96 : 62,
        recommendation: `Convert ${recommendedExits} to outbound-only flow. Divide spectators by stand, keep the emergency vehicle lane clear, broadcast calm multilingual instructions and position medical teams outside exit convergence points.`,
        outcome: `Estimated full clearance: ${stadiumState.emergencyState.estimatedEvacuationTime || Math.ceil(stadiumState.spectatorsInside / 5000)} minutes under controlled conditions.`,
        requiredStaff: 'All Security, Volunteers, Medical and PA Coordination teams',
        timeEstimate: `${stadiumState.emergencyState.estimatedEvacuationTime || 14} minutes`,
        confidence: 94,
        warning: 'Never route spectators toward the affected zone. Avoid elevators and prevent reverse flow.',
      };
    }

    if (/staff|personnel|volunteer|guard|medical team/.test(query)) {
      return {
        summary: staffShortage > 0 ? `Current total staffing shortage is ${staffShortage} personnel.` : 'Current staffing levels meet the configured operational minimum.',
        riskScore: clamp(staffShortage * 6),
        recommendation: staffShortage > 0
          ? 'Reassign reserve volunteers to high-density sectors first, then cover gate operations and medical access corridors. Do not reduce emergency response teams.'
          : 'Maintain current deployment and keep the mobile reserve team unassigned for rapid response.',
        outcome: 'Improve coverage at gates and high-density sectors without weakening emergency readiness.',
        requiredStaff: staffShortage > 0 ? `${staffShortage} additional personnel from reserve pool` : 'No additional staff required',
        timeEstimate: '5–10 minutes',
        confidence: 92,
        warning: 'Never reassign medical or fire-response personnel for routine queue management.',
      };
    }

    if (/maintenance|equipment|failure|health|scanner|generator|cctv system/.test(query)) {
      return {
        summary: criticalMaintenance
          ? `${criticalMaintenance.name} at ${criticalMaintenance.location} requires attention. Health is ${criticalMaintenance.health}% and status is ${criticalMaintenance.status}.`
          : `Stadium health score is ${stadiumState.healthScore}%. No critical maintenance item is currently detected.`,
        riskScore: criticalMaintenance ? clamp(100 - criticalMaintenance.health) : clamp(100 - stadiumState.healthScore),
        recommendation: criticalMaintenance
          ? `Dispatch the ${criticalMaintenance.category} maintenance team, activate backup capacity and isolate the faulty unit without interrupting nearby safety systems.`
          : 'Continue preventive inspections and prioritize ticket scanners, CCTV, PA systems and emergency generators before peak entry.',
        outcome: 'Restore equipment reliability and protect stadium health score.',
        requiredStaff: '2 Maintenance Engineers, 1 Systems Technician',
        timeEstimate: criticalMaintenance ? '10–25 minutes' : 'Routine inspection cycle',
        confidence: 91,
        warning: 'Do not take redundant safety systems offline simultaneously.',
      };
    }

    if (/weather|rain|storm|temperature|heat|wind/.test(query)) {
      return {
        summary: `Current weather is ${stadiumState.weather.condition}, ${stadiumState.weather.temp}°C, humidity ${stadiumState.weather.humidity}% and wind ${stadiumState.weather.windSpeed} km/h.`,
        riskScore: stadiumState.weather.temp >= 32 ? 58 : stadiumState.weather.windSpeed >= 35 ? 70 : 18,
        recommendation: stadiumState.weather.temp >= 30
          ? 'Increase hydration points, rotate exposed staff and monitor queues for heat stress.'
          : 'Maintain routine weather monitoring and keep covered concourses ready for shelter operations.',
        outcome: 'Reduce weather-related medical incidents and maintain safe spectator movement.',
        requiredStaff: 'Medical standby, hydration volunteers, weather officer',
        timeEstimate: 'Continuous monitoring',
        confidence: 98,
        warning: 'Escalate immediately if lightning, extreme wind or heat thresholds are exceeded.',
      };
    }

    if (/sustain|energy|solar|water|waste|carbon|recycling/.test(query)) {
      const solarShare = Math.round((sustainability.solarContributionKw / Math.max(1, sustainability.energyUsageKw)) * 100);
      return {
        summary: `Current energy demand is ${sustainability.energyUsageKw.toLocaleString()} kW with ${solarShare}% supplied by solar. Recycling rate is ${sustainability.recyclingRatePct}%.`,
        riskScore: sustainability.recyclingRatePct < 50 ? 48 : 18,
        recommendation: 'Shift non-critical loads to solar-supported circuits, increase recycling staff at food courts and monitor water consumption during half-time peak.',
        outcome: 'Lower grid demand, waste contamination and match-day carbon intensity.',
        requiredStaff: '2 Sustainability Operators, 6 Waste Volunteers',
        timeEstimate: '20–30 minutes',
        confidence: 90,
        warning: 'Never reduce power to CCTV, PA, access control or emergency systems.',
      };
    }

    if (/status|overview|summary|everything|report/.test(query)) {
      return {
        summary: `Stadium health is ${stadiumState.healthScore}%, occupancy is ${Math.round((stadiumState.spectatorsInside / stadiumState.capacity) * 100)}%, with ${activeIncidents.length} active incidents. ${mostCongestedGate.name} is the highest-pressure gate and ${busiestZone.name} is the busiest sector.`,
        riskScore: clamp(Math.max(stadiumState.riskScore, activeIncidents.length * 15, busiestZone.riskScore)),
        recommendation: `Prioritize ${mostCongestedGate.name} queue relief, monitor ${busiestZone.name}, and keep response teams focused on unresolved incidents.`,
        outcome: 'Maintain stable stadium operations through the next match-entry peak.',
        requiredStaff: 'Command team plus existing operational units',
        timeEstimate: 'Next 15 minutes',
        confidence: 96,
        warning: 'Watch for simultaneous gate congestion and high-density sector movement.',
      };
    }

    return {
      summary: 'I can analyze stadium operations using live gates, sectors, incidents, parking, staff, maintenance, weather and sustainability data.',
      riskScore: stadiumState.riskScore,
      recommendation: 'Ask a specific operational question, such as “Which gate is congested?”, “Where should spectators be redirected?” or “Create an evacuation plan.”',
      outcome: 'A focused, data-driven command recommendation.',
      requiredStaff: 'Depends on the selected operation',
      timeEstimate: 'Immediate analysis',
      confidence: 86,
      warning: 'AI recommendations should be confirmed by the stadium command officer before physical action.',
    };
  };

  const buildGeminiPrompt = (question: string) => JSON.stringify({
    question,
    stadium: {
      capacity: stadiumState.capacity,
      spectatorsInside: stadiumState.spectatorsInside,
      healthScore: stadiumState.healthScore,
      riskScore: stadiumState.riskScore,
      weather: stadiumState.weather,
      emergency: stadiumState.emergencyState,
    },
    zones,
    gates,
    parkingZones,
    incidents,
    staff,
    maintenanceItems,
    sustainability,
  });

  const sendQuestion = async (question: string) => {
    const cleanQuestion = sanitizeQuestion(question);
    if (!cleanQuestion || loading) return;

    setMessages((previous) => [...previous, { sender: 'user', text: cleanQuestion }]);
    setInput('');
    setLoading(true);

    let answer: AIResponse | undefined;

    if (!mockAiMode) {
      try {
        answer = await requestCopilotAnswer(cleanQuestion, JSON.parse(buildGeminiPrompt(cleanQuestion)));
      } catch (error) {
        console.warn('Secure AI backend unavailable; using offline operations engine.', error);
      }
    }

    answer ??= makeOfflineAnswer(cleanQuestion);

    setMessages((previous) => [
      ...previous,
      {
        sender: 'ai',
        text: `Operations analysis complete with ${answer.confidence}% confidence.`,
        data: answer,
      },
    ]);
    setLoading(false);

    window.setTimeout(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, 50);
  };

  return (
    <aside
      className={`fixed right-0 top-0 z-50 flex h-screen w-full flex-col border-l border-[#1E293B] bg-[#0B1728] shadow-2xl transition-transform duration-300 sm:w-[480px] ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <header className="flex items-center justify-between border-b border-[#1E293B] bg-[#07111F] p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-2 text-sky-400">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-slate-100">FIFA Operations Copilot</h3>
            <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {!mockAiMode && import.meta.env.VITE_API_BASE_URL ? 'SECURE GEMINI BACKEND + LIVE DATA' : 'OFFLINE LIVE-DATA ENGINE'}
            </p>
          </div>
        </div>
        <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 transition hover:bg-[#111F33] hover:text-white" aria-label="Close AI Copilot">
          <X className="h-5 w-5" />
        </button>
      </header>

      <div className="border-b border-[#1E293B] bg-[#07111F]/50 p-3">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">Try a live question</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => sendQuestion(question)}
              className="whitespace-nowrap rounded-full border border-sky-500/20 bg-sky-500/5 px-3 py-1.5 text-[10px] font-semibold text-sky-300 transition hover:border-sky-400/50 hover:bg-sky-500/10"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div key={`${message.sender}-${index}`} className={message.sender === 'user' ? 'flex justify-end' : 'flex justify-start'}>
            {message.sender === 'user' ? (
              <div className="max-w-[86%] rounded-2xl rounded-br-sm bg-sky-500 px-4 py-3 text-sm font-medium text-[#07111F] shadow-lg">
                {message.text}
              </div>
            ) : (
              <div className="w-full max-w-[96%] space-y-3 rounded-2xl rounded-bl-sm border border-[#1E293B] bg-[#111F33] p-4 shadow-lg">
                <div className="flex items-start gap-2">
                  <Bot className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky-400" />
                  <p className="text-xs leading-relaxed text-slate-300">{message.text}</p>
                </div>

                {message.data && (
                  <div className="space-y-3">
                    <div className="rounded-lg border border-sky-500/20 bg-[#07111F] p-3">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-400"><Sparkles className="h-3 w-3" /> Analysis</span>
                        <span className={`rounded px-2 py-0.5 text-[10px] font-black ${message.data.riskScore >= 70 ? 'bg-red-500/10 text-red-400' : message.data.riskScore >= 40 ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'}`}>RISK {message.data.riskScore}%</span>
                      </div>
                      <p className="text-xs font-semibold leading-relaxed text-slate-200">{message.data.summary}</p>
                    </div>

                    <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                      <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400"><ShieldCheck className="h-3 w-3" /> Recommended action</span>
                      <p className="text-xs leading-relaxed text-slate-200">{message.data.recommendation}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-[#1E293B] bg-[#07111F] p-2.5">
                        <span className="flex items-center gap-1 text-[9px] font-bold uppercase text-slate-500"><Users className="h-3 w-3" /> Resources</span>
                        <p className="mt-1 text-[10px] font-semibold text-slate-300">{message.data.requiredStaff}</p>
                      </div>
                      <div className="rounded-lg border border-[#1E293B] bg-[#07111F] p-2.5">
                        <span className="flex items-center gap-1 text-[9px] font-bold uppercase text-slate-500"><Clock3 className="h-3 w-3" /> ETA</span>
                        <p className="mt-1 text-[10px] font-semibold text-slate-300">{message.data.timeEstimate}</p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-violet-500/20 bg-violet-500/5 p-3">
                      <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-400"><CheckCircle2 className="h-3 w-3" /> Expected outcome</span>
                      <p className="text-xs text-slate-300">{message.data.outcome}</p>
                    </div>

                    <div className="flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-400" />
                      <p className="text-[10px] leading-relaxed text-amber-100/80">{message.data.warning}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#1E293B] bg-[#111F33] px-4 py-3 text-xs text-slate-400">
              <Sparkles className="h-4 w-4 animate-pulse text-sky-400" /> Analyzing live stadium telemetry…
            </div>
          </div>
        )}
      </div>

      <footer className="border-t border-[#1E293B] bg-[#07111F] p-4">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendQuestion(input);
          }}
          className="flex items-end gap-2"
        >
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                sendQuestion(input);
              }
            }}
            placeholder="Ask: Which gate is congested?"
            rows={2}
            className="min-h-[48px] flex-1 resize-none rounded-xl border border-[#1E293B] bg-[#111F33] px-3 py-2.5 text-xs text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/10"
          />
          <button type="submit" disabled={loading || !input.trim()} className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500 text-[#07111F] transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-40" aria-label="Send question">
            <Send className="h-4 w-4" />
          </button>
        </form>
        <p className="mt-2 text-center text-[9px] text-slate-600">Safety decisions require confirmation by the stadium command officer.</p>
      </footer>
    </aside>
  );
};

export default GeminiAssistant;
