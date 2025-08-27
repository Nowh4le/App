import React, { useState, useEffect, useRef } from 'react';

/* --- Simple SVG icons that render --- */
const CalendarIcon = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const PatchIcon = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="5" width="14" height="14" rx="3" />
    <path d="M9 9h6M9 15h6" />
  </svg>
);

const LeafIcon = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 21c8 0 14-6 14-14V3h-4C7 3 3 7 3 15v6h2z" />
  </svg>
);

/* --- Small presentational card --- */
function StatCard({ icon, label, value }) {
  return (
    <div className="card" style={{
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: "0.75rem",
      textAlign: "left"
    }}>
      <div className="row center" style={{ justifyContent: "space-between" }}>
        <div className="row center" style={{ gap: "0.5rem" }}>
          {icon}
          <strong>{label}</strong>
        </div>
      </div>
      <p style={{ fontSize: "1.25rem", marginTop: "0.75rem" }}>{value}</p>
    </div>
  );
}

export default function App() {
  // Core cycle state (kept from the original domain but now valid)
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [lastPeriodStart, setLastPeriodStart] = useState(new Date(2024, 6, 15));
  const [currentDayInCycle, setCurrentDayInCycle] = useState(1);
  const [patchesUsed, setPatchesUsed] = useState(8);
  const [patchesThisCycle, setPatchesThisCycle] = useState(2);

  // Derive current day and roll over per cycle
  useEffect(() => {
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastPeriodStart.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const day = (diffDays % cycleLength) || cycleLength;

    setCurrentDayInCycle(day);

    // Reset per-cycle counters on day 1
    if (day === 1) {
      setPatchesThisCycle(0);
    }
  }, [lastPeriodStart, cycleLength]);

  // Actions
  const handleSyncPatch = () => {
    setPatchesUsed((n) => n + 1);
    setPatchesThisCycle((n) => n + 1);
  };

  // Simple helpers
  const nextPeriodIn = cycleLength - currentDayInCycle;

  return (
    <div className="page">
      <header className="container stack">
        <div className="row center" style={{ justifyContent: "space-between" }}>
          <div className="row center" style={{ gap: "0.75rem" }}>
            <img className="logo react" src="/react.svg" alt="" aria-hidden="true" />
            <h1 style={{ margin: 0 }}>Aveline</h1>
          </div>
          <nav className="row center" style={{ gap: "1rem" }}>
            <a href="#" aria-label="Dashboard">Home</a>
            <a href="#" aria-label="Calendar">Calendar</a>
            <a href="#" aria-label="Sustainability">Impact</a>
            <a href="#" aria-label="Settings">Settings</a>
          </nav>
        </div>
      </header>

      <main className="container stack">
        {/* Responsive stat grid: 1col mobile, 2col tablet, 3col laptop */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            icon={<CalendarIcon />}
            label="Cycle Day"
            value={`${currentDayInCycle} / ${cycleLength}`}
          />
          <StatCard
            icon={<PatchIcon />}
            label="Patches This Cycle"
            value={`${patchesThisCycle}`}
          />
          <StatCard
            icon={<LeafIcon />}
            label="Next Period In"
            value={`${nextPeriodIn} day${nextPeriodIn === 1 ? "" : "s"}`}
          />
        </section>

        {/* Actions section reflows from 1 to 2 columns */}
        <section className="grid grid-cols-1 sm:grid-cols-2">
          <div className="card stack">
            <h2 style={{ margin: 0 }}>Quick Actions</h2>
            <div className="row" style={{ gap: "0.75rem" }}>
              <button onClick={handleSyncPatch}>Sync Patch</button>
              <button onClick={() => setLastPeriodStart(new Date())}>
                Mark Period Start
              </button>
            </div>
          </div>

          <div className="card stack">
            <h2 style={{ margin: 0 }}>Cycle Settings</h2>
            <div className="row" style={{ gap: "0.5rem", flexWrap: "wrap" }}>
              <label>
                <span>Cycle Length</span><br />
                <input
                  type="number"
                  min="18"
                  max="60"
                  value={cycleLength}
                  onChange={(e) => setCycleLength(parseInt(e.target.value || "0", 10))}
                  style={{ width: "8ch" }}
                />
              </label>
              <label>
                <span>Period Length</span><br />
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={periodLength}
                  onChange={(e) => setPeriodLength(parseInt(e.target.value || "0", 10))}
                  style={{ width: "8ch" }}
                />
              </label>
            </div>
            <p style={{ marginTop: "0.5rem" }}>
              Patches used (all time): <strong>{patchesUsed}</strong>
            </p>
          </div>
        </section>
      </main>

      <footer className="container" style={{ marginTop: "2rem", opacity: 0.8 }}>
        <p style={{ margin: 0 }}>Made with care — biodegradable warmth and smart relief.</p>
      </footer>
    </div>
  );
}
// --- Main App Component ---
export default function App() {
  const [screen, setScreen] = useState('onboarding');
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [lastPeriodStart, setLastPeriodStart] = useState(new Date(2024, 6, 15));
  const [currentDayInCycle, setCurrentDayInCycle] = useState(1);
  const [patchesUsed, setPatchesUsed] = useState(8);
  const [patchesThisCycle, setPatchesThisCycle] = useState(2);
  const [showSyncMessage, setShowSyncMessage] = useState(false);
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [showAppGuide, setShowAppGuide] = useState(false);
  const [showPersonalInfo, setShowPersonalInfo] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    const today = new Date();
    const diffTime = Math.abs(today - lastPeriodStart);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const newCurrentDay = (diffDays % cycleLength) || cycleLength;
    if (newCurrentDay === 1 && currentDayInCycle !== 1) {
        setPatchesThisCycle(0);
    }
    setCurrentDayInCycle(newCurrentDay);
  }, [lastPeriodStart, cycleLength, currentDayInCycle]);

  const handleOnboardingComplete = () => setScreen('home');
  const handleSyncPatch = () => {
    setPatchesUsed(prev => prev + 1);
    setPatchesThisCycle(prev => prev + 1);
    setShowSyncMessage(true);
    setTimeout(() => setShowSyncMessage(false), 3000);
  };
   const handleOrderPlaced = () => {
    setIsOrdering(false);
    setShowOrderConfirmation(true);
    setTimeout(() => {
        setShowOrderConfirmation(false);
    }, 3000);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding':
        return <OnboardingScreen onComplete={handleOnboardingComplete} setCycleLength={setCycleLength} setPeriodLength={setPeriodLength} />;
      case 'home':
        return <HomeScreen currentDay={currentDayInCycle} cycleLength={cycleLength} periodLength={periodLength} onSyncPatch={handleSyncPatch} setScreen={setScreen} patchesThisCycle={patchesThisCycle} setIsOrdering={setIsOrdering} setShowInstructions={setShowInstructions} />;
      case 'cycle':
        return <CycleScreen cycleLength={cycleLength} periodLength={periodLength} lastPeriodStart={lastPeriodStart} />;
      case 'assistant':
        return <AssistantScreen />;
      case 'impact':
        return <ImpactScreen patchesUsed={patchesUsed} />;
      case 'settings':
        return <SettingsScreen cycleLength={cycleLength} setCycleLength={setCycleLength} periodLength={periodLength} setPeriodLength={setPeriodLength} setShowAppGuide={setShowAppGuide} setShowPersonalInfo={setShowPersonalInfo} setShowAbout={setShowAbout} />;
      case 'logSymptoms':
        return <LogSymptomsScreen setScreen={setScreen} />;
      default:
        return <HomeScreen currentDay={currentDayInCycle} cycleLength={cycleLength} periodLength={periodLength} onSyncPatch={handleSyncPatch} setScreen={setScreen} patchesThisCycle={patchesThisCycle} setIsOrdering={setIsOrdering} setShowInstructions={setShowInstructions} />;
    }
  };

  return (
    <div className="w-full h-screen bg-gray-200 flex items-center justify-center font-sans p-4">
      <div className="w-[400px] h-[888px] max-h-[90vh] bg-white rounded-[40px] shadow-2xl border-8 border-gray-800 overflow-hidden flex flex-col">
        <div className="flex-grow overflow-y-auto bg-gray-50 relative">
          {renderScreen()}
          {isOrdering && <OrderModal setIsOrdering={setIsOrdering} onOrderPlaced={handleOrderPlaced} />}
          {showInstructions && <InstructionsModal setShowInstructions={setShowInstructions} />}
          {showAppGuide && <AppGuideModal setShowAppGuide={setShowAppGuide} />}
          {showPersonalInfo && <PersonalInfoModal setShowPersonalInfo={setShowPersonalInfo} />}
          {showAbout && <AboutModal setShowAbout={setShowAbout} />}
        </div>
        {screen !== 'onboarding' && (
          <BottomNav activeScreen={screen} setScreen={setScreen} />
        )}
        {showSyncMessage && (
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-green-500 text-white text-sm font-semibold py-2 px-4 rounded-full shadow-lg animate-fade-in-out">
            Patch Synced & Data Logged!
          </div>
        )}
        {showOrderConfirmation && (
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-sm font-semibold py-2 px-4 rounded-full shadow-lg animate-fade-in-out">
                Order Placed Successfully!
            </div>
        )}
      </div>
      <style>{`
        :root { --brand-pink: #ec4899; --brand-purple: #8b5cf6; }
        .progress-ring-circle { transition: stroke-dashoffset 0.5s ease-in-out; transform: rotate(-90deg); transform-origin: 50% 50%; }
        @keyframes fade-in-out { 0%, 100% { opacity: 0; transform: translate(-50%, 10px); } 10%, 90% { opacity: 1; transform: translate(-50%, 0); } }
        .animate-fade-in-out { animation: fade-in-out 3s ease-in-out; }
        .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .modal-bg { animation: bgFadeIn 0.3s ease-in-out; }
        @keyframes bgFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .modal-content { animation: contentSlideUp 0.3s ease-in-out; }
        @keyframes contentSlideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}

// --- Screen Components ---

const OnboardingScreen = ({ onComplete, setCycleLength, setPeriodLength }) => {
    const [step, setStep] = useState(1);
    return (
        <div className="h-full flex flex-col justify-between p-8 text-center bg-gradient-to-b from-pink-100 to-purple-100">
            {step === 1 && (<div className="flex flex-col items-center justify-center flex-grow animate-fade-in"><h1 className="text-4xl font-bold text-pink-600 mb-4">Welcome to Aveline</h1><p className="text-gray-600 text-lg">Smart, sustainable relief is here. Let's personalize your experience.</p></div>)}
            {step === 2 && (<div className="flex flex-col items-center justify-center flex-grow animate-fade-in"><h2 className="text-2xl font-semibold text-gray-800 mb-6">Tell us about your cycle</h2><div className="w-full"><label className="block text-left text-gray-600 mb-2">Average Cycle Length (days)</label><input type="number" defaultValue="28" onChange={(e) => setCycleLength(parseInt(e.target.value))} className="w-full p-3 rounded-lg border-2 border-gray-200 focus:border-pink-500 focus:ring-pink-500 transition"/></div><div className="w-full mt-4"><label className="block text-left text-gray-600 mb-2">Average Period Length (days)</label><input type="number" defaultValue="5" onChange={(e) => setPeriodLength(parseInt(e.target.value))} className="w-full p-3 rounded-lg border-2 border-gray-200 focus:border-pink-500 focus:ring-pink-500 transition"/></div><p className="text-xs text-gray-400 mt-4">You can always change this in settings.</p></div>)}
            <div className="flex justify-center">{step === 1 ? <button onClick={() => setStep(2)} className="w-full bg-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-pink-700 transition transform hover:scale-105">Get Started</button> : <button onClick={onComplete} className="w-full bg-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-pink-700 transition transform hover:scale-105">Finish Setup</button>}</div>
        </div>
    );
};

const ProgressRing = ({ radius, stroke, progress }) => {
    const normalizedRadius = radius - stroke * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <svg height={radius * 2} width={radius * 2} className="relative">
            <circle stroke="#f3e8ff" strokeWidth={stroke} fill="transparent" r={normalizedRadius} cx={radius} cy={radius} />
            <circle
                className="progress-ring-circle"
                stroke="url(#paint0_linear_1_2)"
                strokeWidth={stroke}
                strokeLinecap="round"
                fill="transparent"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                style={{ strokeDashoffset }}
                strokeDasharray={circumference + ' ' + circumference}
            />
            <defs>
                <linearGradient id="paint0_linear_1_2" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#d946ef"/>
                    <stop offset="1" stopColor="#ec4899"/>
                </linearGradient>
            </defs>
        </svg>
    );
};

const HomeScreen = ({ currentDay, cycleLength, periodLength, onSyncPatch, setScreen, patchesThisCycle, setIsOrdering, setShowInstructions }) => {
    const isPeriod = currentDay <= periodLength;
    const isPainPredicted = currentDay === periodLength || currentDay <= 2 || currentDay >= cycleLength - 1;
    const progress = (currentDay / cycleLength) * 100;

    return (
        <div className="p-6 space-y-5 bg-gray-50">
            <header className="flex justify-between items-center">
                <div>
                    <p className="text-gray-500 text-sm">Welcome back,</p>
                    <h1 className="text-2xl font-bold text-gray-800">Aiswarya</h1>
                </div>
                <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
                    <SunIcon className="w-6 h-6 text-pink-500" />
                </div>
            </header>

            <div className="relative flex items-center justify-center h-52">
                <ProgressRing radius={100} stroke={12} progress={progress} />
                <div className="absolute flex flex-col items-center justify-center text-center">
                    <p className="text-lg font-medium text-gray-500">Day</p>
                    <p className="text-6xl font-bold text-gray-800">{currentDay}</p>
                    <p className="text-gray-500">of {cycleLength}</p>
                    {isPeriod && <div className="mt-2 text-xs font-bold text-pink-600 bg-pink-100 px-3 py-1 rounded-full">PERIOD</div>}
                </div>
            </div>

            <div className={`p-5 rounded-2xl shadow-md ${isPainPredicted ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'} border`}>
                <h2 className="font-bold text-lg mb-2 text-gray-800">AI Pain Prediction</h2>
                <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${isPainPredicted ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                    <p className={`flex-1 ${isPainPredicted ? 'text-red-800' : 'text-green-800'}`}>
                        {isPainPredicted ? "Heads up! Cramps are likely within 24 hours." : "All clear. No pain predicted for today."}
                    </p>
                </div>
                {isPainPredicted && <button className="mt-4 w-full bg-white text-pink-600 font-semibold py-2 px-4 rounded-lg border border-pink-200 hover:bg-pink-50 transition">Apply a Patch Now</button>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-md border text-center">
                    <p className="text-gray-600 text-sm">Patches This Cycle</p>
                    <p className="text-4xl font-bold text-purple-600 mt-1">{patchesThisCycle}</p>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-md border text-center">
                    <p className="text-gray-600 text-sm">Next Period In</p>
                    <p className="text-4xl font-bold text-pink-600 mt-1">{cycleLength - currentDay} <span className="text-2xl">days</span></p>
                </div>
            </div>
            
            <div>
                <h2 className="font-bold text-lg mb-3 text-gray-700">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={onSyncPatch} className="bg-white p-4 rounded-xl shadow-md text-center hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col items-center justify-center">
                        <span className="text-3xl">📡</span>
                        <p className="font-semibold text-gray-700 mt-1 text-sm">Sync NFC Patch</p>
                    </button>
                    <button onClick={() => setScreen('logSymptoms')} className="bg-white p-4 rounded-xl shadow-md text-center hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col items-center justify-center">
                        <span className="text-3xl">📝</span>
                        <p className="font-semibold text-gray-700 mt-1 text-sm">Log Symptoms</p>
                    </button>
                     <button onClick={() => setIsOrdering(true)} className="bg-white p-4 rounded-xl shadow-md text-center hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col items-center justify-center">
                        <span className="text-3xl">🛍️</span>
                        <p className="font-semibold text-gray-700 mt-1 text-sm">Order Patches</p>
                    </button>
                     <button onClick={() => setShowInstructions(true)} className="bg-white p-4 rounded-xl shadow-md text-center hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col items-center justify-center">
                        <span className="text-3xl">💡</span>
                        <p className="font-semibold text-gray-700 mt-1 text-sm">How to Apply</p>
                    </button>
                </div>
            </div>
        </div>
    );
};


const LogSymptomsScreen = ({ setScreen }) => {
    const [selectedSymptom, setSelectedSymptom] = useState(null);
    const symptoms = [
        { id: 'dysmenorrhea', name: 'Dysmenorrhea (Cramps)', emoji: '😖', tips: ["Apply an Aveline heat patch for targeted, soothing relief.", "Try gentle yoga poses like Child's Pose or Cat-Cow to relax pelvic muscles.", "Sip on ginger or chamomile tea, which have anti-inflammatory properties.", "Eat foods rich in magnesium, like dark chocolate, avocados, and nuts."]},
        { id: 'bloating', name: 'Bloating', emoji: '🎈', tips: ["Drink plenty of water to help flush out excess sodium.", "Avoid carbonated drinks and salty, processed foods.", "Eat potassium-rich foods like bananas and sweet potatoes.", "Go for a light walk to help stimulate digestion."]},
        { id: 'headache', name: 'Headache', emoji: '🤕', tips: ["Stay hydrated, as dehydration is a common cause of headaches.", "Apply a cool compress to your forehead or the back of your neck.", "Practice relaxation techniques like deep breathing.", "Limit screen time and ensure your room is dimly lit."]},
        { id: 'fatigue', name: 'Fatigue', emoji: '😴', tips: ["Prioritize getting 7-9 hours of quality sleep.", "Eat iron-rich foods like spinach, lentils, and red meat to combat low energy.", "Engage in light physical activity, like a short walk, to boost energy levels.", "Take short, restorative breaks throughout the day."]}
    ];
    const symptomData = symptoms.find(s => s.id === selectedSymptom);
    return (<div className="p-6"><div className="flex items-center mb-6"><button onClick={() => setScreen('home')} className="mr-4 text-gray-500 hover:text-gray-800"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg></button><h1 className="text-3xl font-bold text-gray-800">Log Your Symptoms</h1></div><p className="text-gray-500 mb-6">How are you feeling today? Select a symptom to get personalized tips.</p><div className="grid grid-cols-2 gap-4">{symptoms.map(symptom => (<button key={symptom.id} onClick={() => setSelectedSymptom(symptom.id)} className={`p-4 rounded-xl text-center border-2 transition ${selectedSymptom === symptom.id ? 'bg-pink-100 border-pink-500' : 'bg-white border-gray-200 hover:border-pink-300'}`}><span className="text-3xl">{symptom.emoji}</span><p className="font-semibold text-gray-700 mt-2 text-sm">{symptom.name}</p></button>))}</div>{symptomData && (<div className="mt-8 bg-white p-6 rounded-2xl shadow-lg border animate-fade-in"><h2 className="text-xl font-bold text-pink-600 mb-4">Tips for {symptomData.name}</h2><ul className="space-y-3 list-disc list-inside text-gray-700">{symptomData.tips.map((tip, index) => (<li key={index}>{tip}</li>))}</ul></div>)}</div>);
};

const OrderModal = ({ setIsOrdering, onOrderPlaced }) => {
    const [quantity, setQuantity] = useState(1);
    const price = 200;
    return (<div className="absolute inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 modal-bg" onClick={() => setIsOrdering(false)}></div><div className="bg-white rounded-2xl shadow-lg w-11/12 max-w-sm overflow-hidden modal-content relative"><div className="bg-pink-50 flex justify-center items-center p-4"><img src="https://placehold.co/200x150/FBCFE8/86198F?text=Aveline+Patches" alt="Aveline Patches Box" className="w-48 h-auto"/></div><div className="p-6"><h2 className="text-xl font-bold text-gray-800">Aveline Heat Patches</h2><p className="text-gray-500 mb-4">Box of 10 biodegradable patches</p><div className="flex justify-between items-center mb-6"><div className="flex items-center border-2 border-gray-200 rounded-full"><button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-2 text-lg font-bold text-pink-600">-</button><span className="px-4 text-lg font-semibold">{quantity}</span><button onClick={() => setQuantity(q => q + 1)} className="px-4 py-2 text-lg font-bold text-pink-600">+</button></div><p className="text-3xl font-bold text-gray-800">₹{(price * quantity).toFixed(2)}</p></div><button onClick={onOrderPlaced} className="w-full bg-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-pink-700 transition">Place Order</button></div></div></div>);
};

const InstructionsModal = ({ setShowInstructions }) => {
    const instructions = [
        "Tear open the pouch. The patch activates on contact with air.",
        "Peel away the protective film from the adhesive side.",
        "Apply the patch to your lower abdomen or back, adhesive side down.",
        "Enjoy 6-8 hours of soothing, hands-free relief."
    ];
    return (<div className="absolute inset-0 z-40 flex items-center justify-center p-4"><div className="absolute inset-0 bg-black/50 modal-bg" onClick={() => setShowInstructions(false)}></div><div className="bg-white rounded-2xl shadow-lg w-full max-w-sm overflow-hidden modal-content relative"><div className="p-6"><div className="flex justify-between items-center mb-4"><h2 className="text-2xl font-bold text-gray-800">How to Apply</h2><button onClick={() => setShowInstructions(false)} className="text-gray-400 hover:text-gray-800 text-3xl">&times;</button></div><div className="space-y-4">{instructions.map((step, i) => (<div key={i} className="flex items-start space-x-4"><div className="flex-shrink-0 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-lg">{i + 1}</div><p className="text-gray-700 mt-1">{step}</p></div>))}</div></div></div></div>);
};

const AppGuideModal = ({ setShowAppGuide }) => {
    const steps = [
        { title: "Track Your Cycle", text: "The home screen shows your current cycle day. The app learns and predicts your period and pain days.", icon: <CalendarIcon className="w-8 h-8 text-pink-500"/> },
        { title: "Log Symptoms & Get Tips", text: "Tap 'Log Symptoms' on the home screen to record how you feel and receive instant, helpful advice.", icon: <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg> },
        { title: "Sync Your Patch", text: "Tap 'Sync NFC Patch' after applying it. This helps the AI make smarter predictions for you.", icon: <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.555a5.5 5.5 0 017.778 0M12 20.5a8.5 8.5 0 01-8.5-8.5 2.5 2.5 0 015 0 3.5 3.5 0 007 0 2.5 2.5 0 015 0 8.5 8.5 0 01-8.5 8.5z"></path></svg> },
        { title: "See Your Impact", text: "Visit the 'Impact' tab to see how many plastic patches you've kept out of landfills. Feel good, do good!", icon: <LeafIcon className="w-8 h-8 text-teal-500"/> }
    ];
    return (<div className="absolute inset-0 z-50 flex items-center justify-center p-4"><div className="absolute inset-0 bg-black/50 modal-bg" onClick={() => setShowAppGuide(false)}></div><div className="bg-white rounded-2xl shadow-lg w-full max-w-sm overflow-hidden modal-content relative"><div className="p-6"><div className="flex justify-between items-center mb-4"><h2 className="text-2xl font-bold text-gray-800">How to Use the App</h2><button onClick={() => setShowAppGuide(false)} className="text-gray-400 hover:text-gray-800 text-3xl">&times;</button></div><div className="space-y-4">{steps.map((step, i) => (<div key={i} className="flex items-center space-x-4"><div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center">{step.icon}</div><div><p className="font-semibold text-gray-800">{step.title}</p><p className="text-gray-600 text-sm">{step.text}</p></div></div>))}</div></div></div></div>);
};

const PersonalInfoModal = ({ setShowPersonalInfo }) => {
    return (<div className="absolute inset-0 z-50 flex items-center justify-center p-4"><div className="absolute inset-0 bg-black/50 modal-bg" onClick={() => setShowPersonalInfo(false)}></div><div className="bg-white rounded-2xl shadow-lg w-full max-w-sm overflow-hidden modal-content relative"><div className="p-6"><div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold text-gray-800">Personal Info</h2><button onClick={() => setShowPersonalInfo(false)} className="text-gray-400 hover:text-gray-800 text-3xl">&times;</button></div><div className="space-y-4 text-lg">
        <div className="flex justify-between"><span className="text-gray-500">Name</span><span className="font-semibold text-gray-800">Aiswarya</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Age</span><span className="font-semibold text-gray-800">20</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Date of Birth</span><span className="font-semibold text-gray-800">25 / 05 / 2005</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Weight</span><span className="font-semibold text-gray-800">60 kg</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Height</span><span className="font-semibold text-gray-800">152 cm</span></div>
    </div></div></div></div>);
};

const AboutModal = ({ setShowAbout }) => {
    return (<div className="absolute inset-0 z-50 flex items-center justify-center p-4"><div className="absolute inset-0 bg-black/50 modal-bg" onClick={() => setShowAbout(false)}></div><div className="bg-white rounded-2xl shadow-lg w-full max-w-sm overflow-hidden modal-content relative max-h-[80vh] flex flex-col"><div className="p-6 border-b"><div className="flex justify-between items-center"><h2 className="text-2xl font-bold text-gray-800">About Aveline</h2><button onClick={() => setShowAbout(false)} className="text-gray-400 hover:text-gray-800 text-3xl">&times;</button></div></div><div className="p-6 overflow-y-auto space-y-4"><p className="text-lg font-semibold text-pink-600">Warmth that understands.</p><p className="text-gray-700">Menstrual pain affects over 70% of women, leading to reduced productivity and significant discomfort. Current solutions are bulky, impractical, or create plastic waste.</p><p className="text-gray-700">Aveline is a biodegradable, self-heating pain relief patch integrated with an AI-powered mobile app for smart, personalized, and sustainable pain management.</p><p className="text-gray-700">Our mission is to provide drug-free, on-the-go pain management that eliminates plastic waste and sets a new benchmark for femtech innovation.</p></div></div></div>);
};

const CycleScreen = ({ cycleLength, periodLength, lastPeriodStart }) => {
    const [view, setView] = useState('calendar'); // State to toggle between 'calendar' and 'history'
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // Mock data for cycle history
    const cycleHistory = [
        { id: 1, startDate: '2024-06-17', endDate: '2024-07-14', cycleLength: 28, periodLength: 5, patchesUsed: 3, },
        { id: 2, startDate: '2024-05-20', endDate: '2024-06-16', cycleLength: 28, periodLength: 5, patchesUsed: 4, },
        { id: 3, startDate: '2024-04-22', endDate: '2024-05-19', cycleLength: 28, periodLength: 6, patchesUsed: 2, }
    ];

    const getDayStatus = (day) => {
        const date = new Date(year, month, day);
        const diffTime = Math.abs(date - lastPeriodStart);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const dayInCycle = (diffDays % cycleLength) || cycleLength;
        if (dayInCycle <= periodLength) return 'period';
        if (dayInCycle >= 11 && dayInCycle <= 16) return 'fertile';
        return 'normal';
    };
    
    const formatDate = (dateString) => {
        const options = { month: 'short', day: 'numeric' };
        // Adding T00:00:00 ensures the date is parsed in the local time zone
        return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cycle</h1>
            
            {/* View Toggle Buttons */}
            <div className="flex bg-gray-200 rounded-full p-1 mb-6">
                <button onClick={() => setView('calendar')} className={`w-1/2 py-2 rounded-full font-semibold transition ${view === 'calendar' ? 'bg-white text-pink-600 shadow' : 'text-gray-500'}`}>Calendar</button>
                <button onClick={() => setView('history')} className={`w-1/2 py-2 rounded-full font-semibold transition ${view === 'history' ? 'bg-white text-pink-600 shadow' : 'text-gray-500'}`}>History</button>
            </div>

            {/* Conditional Rendering based on view state */}
            {view === 'calendar' && (
                <div className="bg-white p-4 rounded-xl shadow-md animate-fade-in">
                    <div className="flex justify-between items-center mb-4">
                        <button className="text-gray-500">&lt;</button>
                        <h2 className="font-bold text-lg">{today.toLocaleString('default', { month: 'long' })} {year}</h2>
                        <button className="text-gray-500">&gt;</button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-2">
                        <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`}></div>)}
                        {Array.from({ length: daysInMonth }).map((_, i) => {
                            const day = i + 1;
                            const status = getDayStatus(day);
                            const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                            let bgClass = 'bg-gray-100';
                            if (status === 'period') bgClass = 'bg-pink-200';
                            if (status === 'fertile') bgClass = 'bg-purple-200';
                            return (<div key={day} className={`h-9 w-9 flex items-center justify-center rounded-full text-sm ${bgClass} ${isToday ? 'ring-2 ring-pink-500 font-bold' : ''}`}>{day}</div>);
                        })}
                    </div>
                    <div className="mt-4 space-y-2 text-sm">
                        <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-pink-200 mr-2"></div>Period</div>
                        <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-purple-200 mr-2"></div>Fertile Window</div>
                    </div>
                </div>
            )}

            {view === 'history' && (
                <div className="space-y-4 animate-fade-in">
                    <h2 className="text-xl font-bold text-gray-700">Past Cycles</h2>
                    {cycleHistory.map(cycle => (
                        <div key={cycle.id} className="bg-white p-4 rounded-xl shadow-md border">
                            <div className="flex justify-between items-center mb-3">
                                <p className="font-bold text-gray-800">{formatDate(cycle.startDate)} - {formatDate(cycle.endDate)}</p>
                                <span className="text-sm font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">{cycle.cycleLength} days</span>
                            </div>
                            <div className="flex justify-around text-center mt-2 pt-3 border-t">
                                <div>
                                    <p className="text-gray-500 text-sm">Period Length</p>
                                    <p className="font-bold text-lg text-gray-800">{cycle.periodLength} days</p>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Patches Used</p>
                                    <p className="font-bold text-lg text-gray-800">{cycle.patchesUsed}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};


const AssistantScreen = ({ /* ...props */ }) => {
    const [messages, setMessages] = useState([{ from: 'ai', text: "Hi! I'm your Aveline AI assistant. How can I help you today? Feel free to ask me anything or select a tip below." }]); const [input, setInput] = useState(''); const [isTyping, setIsTyping] = useState(false); const chatEndRef = useRef(null);
    const scrollToBottom = () => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }; useEffect(scrollToBottom, [messages]);
    const getAIResponse = (userMessage) => { const msg = userMessage.toLowerCase(); if (msg.includes('cramp') || msg.includes('pain')) { return "For cramps, try gentle stretching or a warm bath. Foods rich in magnesium, like dark chocolate and almonds, can also help relax your muscles. Our heat patch is great for targeted relief!"; } if (msg.includes('food') || msg.includes('eat')) { return "During your period, focus on anti-inflammatory foods. Berries, fatty fish (like salmon), ginger, and turmeric are excellent choices. Try to limit caffeine and salty foods, which can cause bloating."; } if (msg.includes('exercise') || msg.includes('workout')) { return "Light exercise like walking, yoga, or gentle stretching can be very beneficial for reducing cramps and boosting your mood. Listen to your body and don't push yourself too hard."; } if (msg.includes('stress') || msg.includes('anxious')) { return "Stress can worsen period symptoms. Try mindfulness exercises, deep breathing, or listening to calming music. A few minutes of quiet time can make a big difference."; } return "That's a great question. While I'm still learning, I'd recommend consulting a healthcare professional for specific medical advice. For general wellness, staying hydrated and getting enough rest is always a good start."; };
    const handleSend = (text) => { if (!text.trim()) return; const userMessage = { from: 'user', text }; setMessages(prev => [...prev, userMessage]); setIsTyping(true); setTimeout(() => { const aiResponse = { from: 'ai', text: getAIResponse(text) }; setMessages(prev => [...prev, aiResponse]); setIsTyping(false); }, 1500); };
    const handleFormSubmit = (e) => { e.preventDefault(); handleSend(input); setInput(''); };
    return (<div className="h-full flex flex-col"><header className="p-4 border-b bg-white/80 backdrop-blur-sm sticky top-0"><h1 className="text-xl font-bold text-center text-gray-800">Aveline AI Assistant</h1></header><div className="flex-grow p-4 space-y-4 overflow-y-auto">{messages.map((msg, index) => (<div key={index} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.from === 'user' ? 'bg-pink-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>{msg.text}</div></div>))}{isTyping && (<div className="flex justify-start"><div className="bg-gray-200 text-gray-800 rounded-2xl rounded-bl-none px-4 py-3"><div className="flex items-center justify-center space-x-1"><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div></div></div></div>)}<div ref={chatEndRef} /></div><div className="p-4 bg-white border-t"><div className="flex gap-2 mb-3 overflow-x-auto pb-2"><button onClick={() => handleSend("Tips for cramps")} className="text-xs font-semibold bg-pink-100 text-pink-700 px-3 py-1 rounded-full whitespace-nowrap">Tips for cramps</button><button onClick={() => handleSend("What food to eat?")} className="text-xs font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full whitespace-nowrap">What food to eat?</button><button onClick={() => handleSend("Best exercise?")} className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full whitespace-nowrap">Best exercise?</button></div><form onSubmit={handleFormSubmit} className="flex items-center space-x-2"><input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything..." className="w-full p-3 rounded-full border-2 border-gray-200 focus:border-pink-500 focus:ring-pink-500 transition"/><button type="submit" className="bg-pink-600 text-white rounded-full p-3 hover:bg-pink-700 transition transform hover:scale-110"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></button></form></div></div>);
};

const ImpactScreen = ({ patchesUsed }) => {
    const plasticAvoided = patchesUsed * 15; const carbonReduction = patchesUsed * 0.1;
    return (<div className="p-6 text-center"><h1 className="text-3xl font-bold text-gray-800 mb-2">Your Eco Impact</h1><p className="text-gray-500 mb-8">See the difference you're making!</p><div className="bg-gradient-to-b from-green-400 to-teal-500 text-white p-8 rounded-2xl shadow-xl mb-6"><p className="text-lg font-medium opacity-90">Plastic Patches Avoided</p><p className="text-6xl font-bold my-2">{patchesUsed}</p><p className="text-md font-medium opacity-90">That's ~{plasticAvoided} grams of plastic!</p></div><div className="bg-gradient-to-b from-blue-400 to-indigo-500 text-white p-8 rounded-2xl shadow-xl"><p className="text-lg font-medium opacity-90">Carbon Footprint Reduced</p><p className="text-6xl font-bold my-2">{carbonReduction.toFixed(1)} <span className="text-3xl">kg</span></p><p className="text-md font-medium opacity-90">Equivalent to planting a tree!</p></div><p className="text-xs text-gray-400 mt-8">By choosing Aveline, you're helping build a healthier planet, one cycle at a time. Thank you!</p></div>);
};

const SettingsScreen = ({ cycleLength, setCycleLength, periodLength, setPeriodLength, setShowAppGuide, setShowPersonalInfo, setShowAbout }) => {
    return (<div className="p-6"><h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1><div className="space-y-4"><div className="bg-white p-4 rounded-xl shadow-md"><h2 className="text-lg font-semibold text-gray-700 mb-2">Account</h2><button onClick={() => setShowPersonalInfo(true)} className="w-full text-left flex justify-between items-center py-2 text-gray-600 hover:text-pink-600"><span>Personal Info</span><span>&gt;</span></button></div><div className="bg-white p-4 rounded-xl shadow-md"><h2 className="text-lg font-semibold text-gray-700 mb-2">Help & Support</h2><button onClick={() => setShowAppGuide(true)} className="w-full text-left flex justify-between items-center py-2 text-gray-600 hover:text-pink-600"><span>How to Use the App</span><span>&gt;</span></button><button onClick={() => setShowAbout(true)} className="w-full text-left flex justify-between items-center py-2 text-gray-600 hover:text-pink-600"><span>About Aveline</span><span>&gt;</span></button></div><div className="bg-white p-4 rounded-xl shadow-md"><h2 className="text-lg font-semibold text-gray-700 mb-2">Cycle Configuration</h2><div className="pt-2"><label className="block text-gray-600 font-semibold mb-2">Average Cycle Length</label><div className="flex items-center"><input type="range" min="20" max="40" value={cycleLength} onChange={(e) => setCycleLength(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" /><span className="ml-4 font-bold text-pink-600 w-8">{cycleLength}</span></div></div><div className="pt-4"><label className="block text-gray-600 font-semibold mb-2">Average Period Length</label><div className="flex items-center"><input type="range" min="2" max="10" value={periodLength} onChange={(e) => setPeriodLength(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" /><span className="ml-4 font-bold text-pink-600 w-8">{periodLength}</span></div></div></div><div className="bg-white p-4 rounded-xl shadow-md"><label className="block text-gray-600 font-semibold mb-2">Notifications</label><div className="flex justify-between items-center"><span>Pain Prediction Alerts</span><label className="inline-flex items-center cursor-pointer"><input type="checkbox" value="" className="sr-only peer" defaultChecked/><div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div></label></div></div></div></div>);
};

// --- Navigation Component ---
const BottomNav = ({ activeScreen, setScreen }) => {
  const navItems = [ { id: 'home', icon: HomeIcon, label: 'Home' }, { id: 'cycle', icon: CalendarIcon, label: 'Cycle' }, { id: 'assistant', icon: AssistantIcon, label: 'AI Help' }, { id: 'impact', icon: LeafIcon, label: 'Impact' }, { id: 'settings', icon: SettingsIcon, label: 'Settings' }, ];
  return (<div className="bg-white/80 backdrop-blur-lg border-t border-gray-200 grid grid-cols-5">{navItems.map(item => { const isActive = activeScreen === item.id; return (<button key={item.id} onClick={() => setScreen(item.id)} className={`flex flex-col items-center justify-center py-3 text-xs transition-colors duration-200 ${isActive ? 'text-pink-600' : 'text-gray-400 hover:text-pink-500'}`}><item.icon className="w-6 h-6 mb-1" /><span className={`font-semibold ${isActive ? 'font-bold' : ''}`}>{item.label}</span></button>);})}</div>);
};
