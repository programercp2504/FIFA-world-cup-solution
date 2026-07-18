import React, { useState } from 'react';
import { Volume2, Sparkles, Languages, Check, Copy } from 'lucide-react';
import { useStadium } from '../context/StadiumContext';

export const MultilingualAnnouncement: React.FC = () => {
  const { incidents, gates } = useStadium();
  const [selectedLang, setSelectedLang] = useState('English');
  const [announcementType, setAnnouncementType] = useState('Evacuation');
  const [customDetail, setCustomDetail] = useState('');
  const [generatedText, setGeneratedText] = useState('Attention all spectators. An evacuation order has been issued. Please proceed to the nearest emergency exits.');
  const [isCopied, setIsCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const languages = [
    { name: 'English', code: 'en-US' },
    { name: 'Spanish', code: 'es-ES' },
    { name: 'French', code: 'fr-FR' },
    { name: 'German', code: 'de-DE' },
    { name: 'Portuguese', code: 'pt-PT' },
    { name: 'Arabic', code: 'ar-SA' },
    { name: 'Hindi', code: 'hi-IN' }
  ];

  const announcementTypes = [
    'Evacuation',
    'Gate Redirection',
    'Lost Person Alert',
    'Parking Saturation',
    'Weather Warning',
    'Match Delay',
    'Medical Alert'
  ];

  // Announcement Translation Repository
  const translations: Record<string, Record<string, string>> = {
    'Evacuation': {
      'English': 'Attention all spectators. An emergency evacuation order has been issued for this sector. Please remain calm and walk to the nearest designated exit immediately.',
      'Spanish': 'Atención a todos los espectadores. Se ha emitido una orden de evacuación de emergencia para este sector. Por favor, mantenga la calma y diríjase a la salida más cercana de inmediato.',
      'French': 'Attention à tous les spectateurs. Un ordre d\'évacuation d\'urgence a été émis pour ce secteur. Veuillez rester calme et vous diriger immédiatement vers la sortie la plus proche.',
      'German': 'Achtung an alle Zuschauer. Für diesen Sektor wurde eine Evakuierung angeordnet. Bitte bewahren Sie die Ruhe und begeben Sie sich sofort zum nächstgelegenen Ausgang.',
      'Portuguese': 'Atenção a todos os espectadores. Uma ordem de evacuação de emergência foi emitida para este setor. Por favor, mantenha a calma e dirija-se imediatamente à saída mais próxima.',
      'Arabic': 'تنبيه لجميع المتفرجين. تم إصدار أمر إخلاء طوارئ لهذا القطاع. يرجى التزام الهدوء والتوجه إلى أقرب مخرج على الفور.',
      'Hindi': 'सभी दर्शकों ध्यान दें। इस क्षेत्र के लिए एक आपातकालीन निकासी आदेश जारी किया गया है। कृपया शांत रहें और तुरंत निकटतम निकास द्वार की ओर चलें।'
    },
    'Gate Redirection': {
      'English': 'Spectators arriving at Gate 9 are advised to redirect to Gate 8 or Gate 11 to avoid wait times. Steward personnel are ready to guide you.',
      'Spanish': 'Se aconseja a los espectadores que lleguen a la Puerta 9 que se redirijan a la Puerta 8 o 11 para evitar tiempos de espera. El personal está listo para guiarle.',
      'French': 'Les spectateurs arrivant à la porte 9 sont priés de se rediriger vers la porte 8 ou la porte 11 pour éviter les temps d\'attente.',
      'German': 'Zuschauer, die an Tor 9 ankommen, werden gebeten, zu Tor 8 oder Tor 11 auszuweichen, um Wartezeiten zu vermeiden.',
      'Portuguese': 'Os espectadores que chegam ao Portão 9 são aconselhados a seguir para o Portão 8 ou Portão 11 para evitar tempos de espera.',
      'Arabic': 'يُنصح المتفرجون القادمون إلى البوابة 9 بالتوجه إلى البوابة 8 أو البوابة 11 لتجنب فترات الانتظار.',
      'Hindi': 'गेट 9 पर पहुंचने वाले दर्शकों को सलाह दी जाती है कि वे प्रतीक्षा समय से बचने के लिए गेट 8 या गेट 11 पर जाएं।'
    },
    'Lost Person Alert': {
      'English': 'Stadium Staff Alert: A lost child wearing a green jersey has been reported near the East Concourse. Please report any details to the nearest volunteer.',
      'Spanish': 'Alerta de personal: Se ha informado de un niño extraviado que viste una camiseta verde cerca del vestíbulo este. Informe a cualquier voluntario.',
      'French': 'Alerte du personnel: Un enfant égaré portant un maillot vert a été signalé près du hall est. Veuillez signaler tout détail au bénévole le plus proche.',
      'German': 'Achtung Personal: Ein vermisstes Kind im grünen Trikot wurde in der Nähe des östlichen Umlaufs gemeldet. Bitte melden Sie Details beim nächsten Ordner.',
      'Portuguese': 'Alerta da equipa: Foi reportada uma criança perdida com uma camisola verde perto do átrio leste. Por favor, reporte qualquer detalhe ao voluntário mais próximo.',
      'Arabic': 'تنبيه للموظفين: تم الإبلاغ عن طفل مفقود يرتدي قميصًا أخضر بالقرب من الردهة الشرقية. يرجى إبلاغ أي تفاصيل لأقرب متطوع.',
      'Hindi': 'कर्मचारी ध्यान दें: पूर्वी कॉन्कोर्स के पास हरे रंग की जर्सी पहने एक खोए हुए बच्चे की सूचना मिली है। कृपया निकटतम स्वयंसेवक को सूचित करें।'
    },
    'Parking Saturation': {
      'English': 'Important Parking Update: Parking Lot C is now completely full. Arriving vehicles are requested to divert to Lot D or South Parking zone grids.',
      'Spanish': 'Actualización de estacionamiento: El lote C está lleno. Se solicita a los vehículos que lleguen que se desvíen al lote D o al sector sur.',
      'French': 'Mise à jour parking: Le parking C est complet. Les véhicules arrivant sont invités à se diriger vers le parking D ou le parking sud.',
      'German': 'Parkplatz-Update: Parkplatz C ist vollständig belegt. Ankommende Fahrzeuge werden gebeten, auf Parkplatz D oder den südlichen Bereich auszuweichen.',
      'Portuguese': 'Atualização de Estacionamento: O Parque C está completamente cheio. Solicita-se aos veículos que chegam que se desviem para o Parque D ou zona Sul.',
      'Arabic': 'تحديث مهم لمواقف السيارات: موقف السيارات C ممتلئ تمامًا الآن. يُرجى من المركبات القادمة التوجه إلى الموقف D أو المنطقة الجنوبية.',
      'Hindi': 'पार्किंग अपडेट: पार्किंग स्थल सी अब पूरी तरह से भर चुका है। आने वाले वाहनों से अनुरोध है कि वे लॉट डी या दक्षिण पार्किंग जोन की ओर जाएं।'
    },
    'Weather Warning': {
      'English': 'Severe Weather Warning: A lightning storm is approaching the venue. Please seek shelter immediately within covered concourse sections.',
      'Spanish': 'Alerta de tormenta eléctrica: Se acerca una tormenta. Busque refugio de inmediato dentro de las secciones cubiertas del vestíbulo.',
      'French': 'Alerte météo: Un orage approche. Veuillez vous abriter immédiatement dans les zones couvertes du stade.',
      'German': 'Unwetterwarnung: Ein Gewitter nähert sich. Bitte suchen Sie unverzüglich Schutz in den überdachten Bereichen des Umlaufs.',
      'Portuguese': 'Aviso de Mau Tempo: Uma trovoada aproxima-se do estádio. Por favor, procure abrigo imediatamente nas secções cobertas.',
      'Arabic': 'تحذير من سوء الأحوال الجوية: تقترب عاصفة رعدية من الملعب. يرجى البحث عن مأوى على الفور داخل الردهات المغطاة.',
      'Hindi': 'खराब मौसम की चेतावनी: एक आकाशीय बिजली तूफान आ रहा है। कृपया तुरंत ढके हुए क्षेत्रों में शरण लें।'
    },
    'Match Delay': {
      'English': 'Match Update: Kickoff is delayed by 15 minutes due to team bus transport congestion. We apologize for the inconvenience.',
      'Spanish': 'Actualización del partido: El saque inicial se retrasa 15 minutos debido al tráfico del autobús del equipo. Disculpen las molestias.',
      'French': 'Mise à jour match: Le coup d\'envoi est retardé de 15 minutes en raison de la circulation difficile du bus des équipes.',
      'German': 'Spiel-Update: Der Anstoß verzögert sich um 15 Minuten aufgrund von Verkehrsverzögerungen beim Mannschaftsbus.',
      'Portuguese': 'Atualização do jogo: O início do jogo foi adiado por 15 minutos devido ao congestionamento do autocarro da equipa.',
      'Arabic': 'تحديث المباراة: تأخر انطلاق المباراة لمدة 15 دقيقة بسبب ازدحام حافلة الفريق. نعتذر عن هذا الإزعاج.',
      'Hindi': 'मैच अपडेट: टीम बस परिवहन भीड़ के कारण किकऑफ़ में 15 मिनट की देरी है। असुविधा के लिए हमें खेद है।'
    },
    'Medical Alert': {
      'English': 'Medical Coordinator Alert: First Aid staff are requested at Concourse Section East. Please yield corridor access to emergency responders.',
      'Spanish': 'Alerta médica: Se solicita personal de primeros auxilios en la sección este del vestíbulo. Ceda el paso a los servicios de emergencia.',
      'French': 'Alerte médicale: Le personnel de premiers secours est demandé dans le hall est. Veuillez laisser passer les secouristes.',
      'German': 'Sanitätsalarm: Ersthelfer werden im östlichen Umlauf benötigt. Bitte halten Sie die Gänge für Einsatzkräfte frei.',
      'Portuguese': 'Alerta Médico: Solicita-se pessoal de primeiros socorros na Secção Leste do átrio. Por favor, ceda passagem aos socorristas.',
      'Arabic': 'تنبيه طبي: يُطلب طاقم الإسعافات الأولية في قسم الردهة الشرقية. يرجى إخلاء الممرات للمسعفين.',
      'Hindi': 'चिकित्सा अलर्ट: पूर्वी कॉन्कोर्स सेक्शन में प्राथमिक चिकित्सा कर्मचारियों की आवश्यकता है। कृपया आपातकालीन कर्मचारियों को रास्ता दें।'
    }
  };

  const handleGenerate = () => {
    let text = translations[announcementType]?.[selectedLang] || '';
    if (customDetail) {
      text += ` ${customDetail}`;
    }
    setGeneratedText(text);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(generatedText);
      const matchedLang = languages.find(l => l.name === selectedLang);
      if (matchedLang) {
        utterance.lang = matchedLang.code;
      }
      
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="bg-[#111F33]/85 border border-[#1E293B] rounded-xl p-5 shadow-lg relative backdrop-blur-md">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1E293B]">
        <Languages className="w-4 h-4 text-sky-400" />
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest font-mono">
          GenAI Multilingual Announcement Writer
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Controls Column */}
        <div className="space-y-4">
          <div>
            <label className="text-[10px] text-slate-500 font-mono uppercase font-bold block mb-1">
              Select Language
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {languages.map((lang) => (
                <button
                  key={lang.name}
                  onClick={() => setSelectedLang(lang.name)}
                  className={`py-1 text-[9px] font-bold font-mono rounded border transition ${
                    selectedLang === lang.name
                      ? 'bg-sky-500/10 border-sky-500/30 text-sky-400'
                      : 'bg-transparent border-[#1E293B] text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-mono uppercase font-bold block mb-1">
              Announcement Topic
            </label>
            <select
              value={announcementType}
              onChange={(e) => setAnnouncementType(e.target.value)}
              className="w-full bg-[#07111F] border border-[#1E293B] rounded px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
            >
              {announcementTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-mono uppercase font-bold block mb-1">
              Add Custom Detail / Target zone
            </label>
            <input
              type="text"
              value={customDetail}
              onChange={(e) => setCustomDetail(e.target.value)}
              placeholder="e.g. East gate stairwell section E4..."
              className="w-full bg-[#07111F] border border-[#1E293B] rounded px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <button
            onClick={handleGenerate}
            className="w-full py-2 bg-sky-500/10 border border-sky-500/30 text-sky-400 font-bold font-mono text-xs uppercase tracking-wider rounded-lg hover:bg-sky-500/20 transition flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Write Translated Announcement
          </button>
        </div>

        {/* Output Column */}
        <div className="bg-[#07111F]/70 border border-[#1E293B] rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-2 border-b border-[#1E293B]/40 text-[9px] font-mono text-slate-500">
              <span>OUTPUT SPEECH READY TEXT ({selectedLang.toUpperCase()})</span>
              <span className="flex items-center gap-0.5">
                Target: <strong className="text-slate-300">{announcementType}</strong>
              </span>
            </div>
            
            <p className="text-xs text-slate-200 font-sans mt-3 leading-relaxed min-h-[90px]">
              {generatedText}
            </p>
          </div>

          <div className="flex gap-2 border-t border-[#1E293B]/40 pt-3 mt-3">
            <button
              onClick={handleSpeak}
              className={`flex-1 py-1.5 border rounded text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition ${
                isSpeaking 
                  ? 'bg-red-500/10 border-red-500/30 text-red-400'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-[#22C55E] hover:bg-emerald-500/20'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              {isSpeaking ? 'Mute' : 'Broadcast Audio'}
            </button>

            <button
              onClick={handleCopy}
              className="px-3.5 py-1.5 bg-slate-800 border border-slate-700 hover:text-slate-100 text-slate-400 rounded flex items-center gap-1 transition"
            >
              {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MultilingualAnnouncement;
