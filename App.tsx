import React from 'react';
import BackgroundCats from './components/BackgroundCats';
import FloatingHearts from './components/FloatingHearts';
import InteractiveBalloons from './components/InteractiveBalloons';
import HeightCheck from './components/HeightCheck';
import Hero from './components/Hero';
import Reasons from './components/Reasons';
import Gallery from './components/Gallery';
import Message from './components/Message';
import AudioPlayer from './components/AudioPlayer';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-pastel-pink via-pastel-peach to-pastel-mint selection:bg-rose-300 selection:text-white overflow-hidden">
      {/* Background & Interactive Elements */}
      <BackgroundCats />
      <FloatingHearts />
      <InteractiveBalloons />
      <AudioPlayer />

      {/* Content Sections */}
      <div className="relative z-10 max-w-screen-2xl mx-auto">
        <Hero />
        
        <div className="space-y-12 pb-12">
          <Reasons />
          <HeightCheck />
          <Gallery />
          <Message />
        </div>
        
        <Footer />
      </div>
    </main>
  );
};

export default App;