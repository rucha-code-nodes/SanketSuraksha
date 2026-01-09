import React from 'react';
import GestureCard from '../components/GestureCard';
import './HandGestures.css';
import signalforhelp from '../assets/images/signal-for-help.png'

const HandGestures = () => {
  
  // This is our data for the 6 gestures
  const gesturesList = [
    {
      id: 1,
      title: "Signal for Help",
      meaning: "I am in danger. Please help me.",
      description: "A continuous hand gesture that can be used without a digital trace. It involves tucking the thumb into the palm and trapping it with the fingers.",
      usage: ["Domestic violence", "Abduction", "Coercive control"],
      // You will replace these image paths with real ones later
      imageSrc: "signalforhelp" 
    },
    {
      id: 2,
      title: "Thumb-to-Palm SOS",
      meaning: "I am being controlled or threatened.",
      description: "A discreet signal where the thumb is pressed against the palm, often held low or hidden from the abuser's view.",
      usage: ["Being followed", "Public transport harassment"],
      imageSrc: "signalforhelp"
    },
    {
      id: 3,
      title: "Hand Over Mouth",
      meaning: "I am not allowed to speak.",
      description: "Covering the mouth with the hand while making fearful eye contact. It signals that the person is being silenced forcibly.",
      usage: ["Forced presence", "Harassment situations"],
      imageSrc: "signalforhelp"
    },
    {
      id: 4,
      title: "Repeated Eye Contact",
      meaning: "Something is wrong. I need help.",
      description: "Making intense, repeated eye contact with a bystander followed by a subtle head shake or look of fear.",
      usage: ["Crowded places", "When hands cannot move"],
      imageSrc: "signalforhelp"
    },
    {
      id: 5,
      title: "Intentional Object Drop",
      meaning: "Please notice me. I need assistance.",
      description: "Deliberately dropping keys, a bag, or a phone to create a noise and a pause, allowing a moment for intervention.",
      usage: ["Walking alone", "Being followed"],
      imageSrc: "signalforhelp"
    },
    {
      id: 6,
      title: "Clenched Fist",
      meaning: "I am under threat but cannot act.",
      description: "Holding a fist tight close to the body, often accompanied by a rigid or frozen posture.",
      usage: ["Immediate physical threat", "High-stress fear"],
      imageSrc: "signalforhelp"
    }
  ];

  return (
    <div className="gestures-page">
      <div className="container">
        <header className="gestures-header">
          <h1>Silent Signs of Distress</h1>
          <p>These gestures are used globally to ask for help without speaking. Learn them to save a life.</p>
        </header>

        {/* The Grid of Cards */}
        <div className="gestures-grid">
          {gesturesList.map((gesture) => (
            <GestureCard 
              key={gesture.id}
              title={gesture.title}
              meaning={gesture.meaning}
              description={gesture.description}
              usage={gesture.usage}
              imageSrc={gesture.imageSrc}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HandGestures;