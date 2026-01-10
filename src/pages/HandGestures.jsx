// import React from 'react';
// import GestureCard from '../components/GestureCard';
// import './HandGestures.css';
// import signalforhelp from '../assets/images/signal-for-help.png'
// import clenchedFist from '../assets/images/clenchedFist.png'
// import eyeContact from '../assets/images/eyeContact.png'
// import handOverMouth from '../assets/images/handOverMouth.png'
// import objectDrop from '../assets/images/objectDrop.png'

// const HandGestures = () => {
  
//   // This is our data for the 6 gestures
//   const gesturesList = [
//     {
//       id: 1,
//       title: "Signal for Help",
//       meaning: "I am in danger. Please help me.",
//       description: "A continuous hand gesture that can be used without a digital trace. It involves tucking the thumb into the palm and trapping it with the fingers.",
//       usage: ["Domestic violence", "Abduction", "Coercive control"],
//       // You will replace these image paths with real ones later
//       imageSrc: signalforhelp
//     },
//     {
//       id: 2,
//       title: "Hand Over Mouth",
//       meaning: "I am not allowed to speak.",
//       description: "Covering the mouth with the hand while making fearful eye contact. It signals that the person is being silenced forcibly.",
//       usage: ["Forced presence", "Harassment situations"],
//       imageSrc: handOverMouth
//     },
//     {
//       id: 3,
//       title: "Repeated Eye Contact",
//       meaning: "Something is wrong. I need help.",
//       description: "Making intense, repeated eye contact with a bystander followed by a subtle head shake or look of fear.",
//       usage: ["Crowded places", "When hands cannot move"],
//       imageSrc: eyeContact
//     },
//     {
//       id: 4,
//       title: "Intentional Object Drop",
//       meaning: "Please notice me. I need assistance.",
//       description: "Deliberately dropping keys, a bag, or a phone to create a noise and a pause, allowing a moment for intervention.",
//       usage: ["Walking alone", "Being followed"],
//       imageSrc: objectDrop
//     },
//     {
//       id: 5,
//       title: "Clenched Fist",
//       meaning: "I am under threat but cannot act.",
//       description: "Holding a fist tight close to the body, often accompanied by a rigid or frozen posture.",
//       usage: ["Immediate physical threat", "High-stress fear"],
//       imageSrc: clenchedFist
//     }
//   ];

//   return (
//     <div className="gestures-page">
//       <div className="container">
//         <header className="gestures-header">
//           <h1>Silent Signs of Distress</h1>
//           <p>These gestures are used globally to ask for help without speaking. Learn them to save a life.</p>
//         </header>

//         {/* The Grid of Cards */}
//         <div className="gestures-grid">
//           {gesturesList.map((gesture) => (
//             <GestureCard 
//               key={gesture.id}
//               title={gesture.title}
//               meaning={gesture.meaning}
//               description={gesture.description}
//               usage={gesture.usage}
//               imageSrc={gesture.imageSrc}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HandGestures;




import React from 'react';
import GestureCard from '../components/GestureCard';
import './HandGestures.css';

// Importing Images
import signalforhelp from '../assets/images/signal-for-help.png';
import clenchedFist from '../assets/images/clenchedFist.png';
import eyeContact from '../assets/images/eyeContact.png';
import handOverMouth from '../assets/images/handOverMouth.png';
import objectDrop from '../assets/images/objectDrop.png';

const HandGestures = () => {
  
  // Data for the gestures
  const gesturesList = [
    {
      id: 1,
      title: "Signal for Help",
      meaning: "I am in danger. Please help me.",
      description: "A continuous hand gesture that can be used without a digital trace. It involves tucking the thumb into the palm and trapping it with the fingers.",
      usage: ["Domestic violence", "Abduction", "Coercive control"],
      imageSrc: signalforhelp
    },
    {
      id: 2,
      title: "Hand Over Mouth",
      meaning: "I am not allowed to speak.",
      description: "Covering the mouth with the hand while making fearful eye contact. It signals that the person is being silenced forcibly.",
      usage: ["Forced presence", "Harassment situations"],
      imageSrc: handOverMouth
    },
    {
      id: 3,
      title: "Repeated Eye Contact",
      meaning: "Something is wrong. I need help.",
      description: "Making intense, repeated eye contact with a bystander followed by a subtle head shake or look of fear.",
      usage: ["Crowded places", "When hands cannot move"],
      imageSrc: eyeContact
    },
    {
      id: 4,
      title: "Intentional Object Drop",
      meaning: "Please notice me. I need assistance.",
      description: "Deliberately dropping keys, a bag, or a phone to create a noise and a pause, allowing a moment for intervention.",
      usage: ["Walking alone", "Being followed"],
      imageSrc: objectDrop
    },
    {
      id: 5,
      title: "Clenched Fist",
      meaning: "I am under threat but cannot act.",
      description: "Holding a fist tight close to the body, often accompanied by a rigid or frozen posture.",
      usage: ["Immediate physical threat", "High-stress fear"],
      imageSrc: clenchedFist
    }
  ];

  return (
    <div className="gestures-page">
      
      {/* 1. Hero Section */}
      <section className="gestures-hero">
        <div className="container">
          <h1>Silent Signs of Distress</h1>
          <p>These gestures are used globally to ask for help without speaking. Learn them to save a life.</p>
          <div className="hero-line"></div>
        </div>
      </section>

      {/* 2. Grid Section */}
      <section className="gestures-content">
        <div className="container">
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
      </section>

    </div>
  );
};

export default HandGestures;