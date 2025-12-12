import React, { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { Sidebar } from './components/Sidebar';
import { EnglishSection } from './components/EnglishSection';
import { MLSection } from './components/MLSection';
import { PythonSection } from './components/PythonSection';
import { DeepLearningSection } from './components/DeepLearningSection';
import { EditingSection } from './components/EditingSection';
import { AIAssistant } from './components/AIAssistant';
import { User, Section } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeSection, setActiveSection] = useState<Section>(Section.ENGLISH);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Check for existing session
  useEffect(() => {
    const savedUser = localStorage.getItem('edu_nexus_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to restore session");
      }
    }
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('edu_nexus_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('edu_nexus_user');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeSection) {
      case Section.ENGLISH:
        return <EnglishSection />;
      case Section.MACHINE_LEARNING:
        return <MLSection />;
      case Section.PYTHON:
        return <PythonSection />;
      case Section.DEEP_LEARNING:
        return <DeepLearningSection />;
      case Section.EDITING:
        return <EditingSection />;
      case Section.AI_ASSISTANT:
        return <AIAssistant user={user} />;
      default:
        return <EnglishSection />;
    }
  };

  return (
    <div className="flex min-h-[100dvh] bg-slate-50">
      <Sidebar 
        currentUser={user}
        currentSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={handleLogout}
        isMobileOpen={isMobileMenuOpen}
        toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />
      
      <main className={`flex-1 transition-all duration-300 ${activeSection === Section.AI_ASSISTANT ? 'lg:ml-64 p-0' : 'lg:ml-64'} w-full`}>
        {/* Mobile Header Spacer to prevent content overlap with hamburger button */}
        <div className="h-16 lg:hidden"></div>
        
        {renderContent()}
      </main>
    </div>
  );
}

export default App;