import React, { useState, useEffect } from 'react';
import { Calendar, TrendingUp, Target, Brain, Heart, Smile, Plus, Check, ChevronRight, BarChart3, Lightbulb } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const MicroHabitHealthBuilder = () => {
  const [currentStep, setCurrentStep] = useState('onboarding');
  const [userProfile, setUserProfile] = useState({});
  const [habits, setHabits] = useState([]);
  const [dailyScores, setDailyScores] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('healthProfile');
    const savedHabits = localStorage.getItem('habits');
    const savedScores = localStorage.getItem('dailyScores');
    const savedStep = localStorage.getItem('currentStep');

    if (savedProfile) setUserProfile(JSON.parse(savedProfile));
    if (savedHabits) setHabits(JSON.parse(savedHabits));
    if (savedScores) setDailyScores(JSON.parse(savedScores));
    if (savedStep) setCurrentStep(savedStep);
  }, []);

  // Save data to localStorage
  const saveToStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const conditions = [
    { 
      id: 'anxiety', 
      name: 'Anxiety Management', 
      icon: Brain,
      description: 'Build habits to reduce worry and promote calm'
    },
    { 
      id: 'depression', 
      name: 'Depression Prevention', 
      icon: Heart,
      description: 'Foster positive mood and energy through small actions'
    },
    { 
      id: 'stress', 
      name: 'Stress Reduction', 
      icon: Smile,
      description: 'Develop resilience and healthy coping mechanisms'
    }
  ];

  const generateHabits = async (condition, profile) => {
    setLoading(true);
    
    // Mock AI API call - replace with actual OpenAI API
    const mockHabits = {
      anxiety: [
        { id: 1, name: "Take 5 deep breaths", description: "Practice box breathing for 1 minute", category: "breathing" },
        { id: 2, name: "Write one worry down", description: "Externalize anxious thoughts on paper", category: "mindfulness" },
        { id: 3, name: "Step outside for 2 minutes", description: "Get fresh air and natural light", category: "movement" },
        { id: 4, name: "Name 3 things you see", description: "Ground yourself in the present moment", category: "grounding" },
        { id: 5, name: "Drink a glass of water slowly", description: "Mindful hydration to center yourself", category: "self-care" }
      ],
      depression: [
        { id: 1, name: "Make your bed", description: "Start the day with a small accomplishment", category: "structure" },
        { id: 2, name: "Text one friend", description: "Maintain social connections with minimal effort", category: "social" },
        { id: 3, name: "Do 5 jumping jacks", description: "Get your heart rate up briefly", category: "movement" },
        { id: 4, name: "Write one good thing", description: "Notice something positive from your day", category: "gratitude" },
        { id: 5, name: "Listen to one favorite song", description: "Use music to boost your mood", category: "joy" }
      ],
      stress: [
        { id: 1, name: "Stretch your neck", description: "Release physical tension in 30 seconds", category: "relaxation" },
        { id: 2, name: "Organize one small area", description: "Clear external space to clear mental space", category: "organization" },
        { id: 3, name: "Say 'no' to one request", description: "Practice healthy boundaries", category: "boundaries" },
        { id: 4, name: "Take a 2-minute walk", description: "Change your environment briefly", category: "movement" },
        { id: 5, name: "Do one task completely", description: "Finish something small to reduce mental load", category: "productivity" }
      ]
    };

    setTimeout(() => {
      const selectedHabits = mockHabits[condition] || mockHabits.anxiety;
      setHabits(selectedHabits);
      saveToStorage('habits', selectedHabits);
      setLoading(false);
      setCurrentStep('dashboard');
      saveToStorage('currentStep', 'dashboard');
    }, 2000);
  };

  const handleOnboardingComplete = (profile) => {
    setUserProfile(profile);
    saveToStorage('healthProfile', profile);
    generateHabits(profile.condition, profile);
  };

  const recordDailyScore = (type, score) => {
    const today = new Date().toISOString().split('T')[0];
    const existingEntry = dailyScores.find(entry => entry.date === today);
    
    let updatedScores;
    if (existingEntry) {
      updatedScores = dailyScores.map(entry => 
        entry.date === today ? { ...entry, [type]: score } : entry
      );
    } else {
      updatedScores = [...dailyScores, { date: today, [type]: score }];
    }
    
    setDailyScores(updatedScores);
    saveToStorage('dailyScores', updatedScores);
  };

  const markHabitComplete = (habitId) => {
    const today = new Date().toISOString().split('T')[0];
    const completedHabits = JSON.parse(localStorage.getItem('completedHabits') || '{}');
    
    if (!completedHabits[today]) {
      completedHabits[today] = [];
    }
    
    if (!completedHabits[today].includes(habitId)) {
      completedHabits[today].push(habitId);
      localStorage.setItem('completedHabits', JSON.stringify(completedHabits));
    }
  };

  const isHabitCompleted = (habitId) => {
    const today = new Date().toISOString().split('T')[0];
    const completedHabits = JSON.parse(localStorage.getItem('completedHabits') || '{}');
    return completedHabits[today]?.includes(habitId) || false;
  };

  const getStreakData = () => {
    return dailyScores.slice(-7).map(entry => ({
      date: new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' }),
      mood: entry.mood || 0,
      energy: entry.energy || 0,
      overall: entry.overall || 0
    }));
  };

  const OnboardingStep = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">MicroWell</h1>
          <p className="text-xl text-gray-600">Build better mental health through tiny, evidence-based habits</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">What would you like to focus on?</h2>
          
          <div className="space-y-4 mb-8">
            {conditions.map((condition) => {
              const Icon = condition.icon;
              return (
                <button
                  key={condition.id}
                  onClick={() => handleOnboardingComplete({ condition: condition.id, name: condition.name })}
                  className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-all text-left group"
                >
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-indigo-200">
                      <Icon className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{condition.name}</h3>
                      <p className="text-gray-600">{condition.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600" />
                  </div>
                </button>
              );
            })}
          </div>
          
          <div className="text-sm text-gray-500 bg-gray-50 p-4 rounded-lg">
            <strong>How it works:</strong> We'll create a personalized plan of 2-minute micro-habits based on clinical research. Track your progress daily and watch small changes compound into meaningful improvements.
          </div>
        </div>
      </div>
    </div>
  );

  const LoadingStep = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-md">
        <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Creating Your Personal Plan</h2>
        <p className="text-gray-600 mb-6">Analyzing research and crafting micro-habits tailored for {userProfile.name}...</p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-indigo-600 h-2 rounded-full animate-pulse" style={{width: '70%'}}></div>
        </div>
      </div>
    </div>
  );

  const Dashboard = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayScores = dailyScores.find(entry => entry.date === today) || {};
    
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Your Wellness Journey</h1>
              <p className="text-gray-600">Focus: {userProfile.name}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Today</p>
              <p className="text-lg font-semibold">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Today's Habits */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Target className="w-5 h-5 mr-2 text-indigo-600" />
                  Today's Micro-Habits
                </h2>
                
                <div className="space-y-4">
                  {habits.map((habit) => (
                    <div key={habit.id} className="border border-gray-200 rounded-xl p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <h3 className="font-medium text-gray-900">{habit.name}</h3>
                            <span className="ml-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">{habit.category}</span>
                          </div>
                          <p className="text-sm text-gray-600">{habit.description}</p>
                        </div>
                        <button
                          onClick={() => markHabitComplete(habit.id)}
                          className={`ml-4 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                            isHabitCompleted(habit.id)
                              ? 'bg-green-500 border-green-500 text-white'
                              : 'border-gray-300 hover:border-green-400'
                          }`}
                        >
                          <Check className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Charts */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
                  7-Day Progress
                </h2>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={getStreakData()}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[0, 10]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="mood" stroke="#8b5cf6" strokeWidth={2} name="Mood" />
                      <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} name="Energy" />
                      <Line type="monotone" dataKey="overall" stroke="#f59e0b" strokeWidth={2} name="Overall" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Daily Check-in */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2 text-indigo-600" />
                  Daily Check-in
                </h2>
                
                <div className="space-y-6">
                  {['mood', 'energy', 'overall'].map((type) => (
                    <div key={type}>
                      <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                        {type} Level (1-10)
                      </label>
                      <div className="flex items-center space-x-2">
                        {[1,2,3,4,5,6,7,8,9,10].map((score) => (
                          <button
                            key={score}
                            onClick={() => recordDailyScore(type, score)}
                            className={`w-8 h-8 rounded-full border-2 text-sm font-medium transition-all ${
                              todayScores[type] === score
                                ? 'bg-indigo-600 border-indigo-600 text-white'
                                : 'border-gray-300 hover:border-indigo-400'
                            }`}
                          >
                            {score}
                          </button>
                        ))}
                      </div>
                      {todayScores[type] && (
                        <p className="text-xs text-gray-500 mt-1">Current: {todayScores[type]}/10</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-sm p-6 text-white">
                <h2 className="text-lg font-semibold mb-4 flex items-center">
                  <Lightbulb className="w-5 h-5 mr-2" />
                  Today's Insight
                </h2>
                <p className="text-indigo-100 text-sm">
                  Micro-habits work because they bypass the brain's resistance to change. Each small action builds neural pathways that make positive behaviors automatic over time.
                </p>
              </div>

              {/* Stats */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Stats</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Days Active</span>
                    <span className="font-semibold">{dailyScores.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg Mood</span>
                    <span className="font-semibold">
                      {dailyScores.length > 0 ? 
                        (dailyScores.reduce((sum, entry) => sum + (entry.mood || 0), 0) / dailyScores.length).toFixed(1) 
                        : '0'}/10
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Habits</span>
                    <span className="font-semibold">{habits.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (loading) return <LoadingStep />;
  if (currentStep === 'onboarding') return <OnboardingStep />;
  return <Dashboard />;
};

// Main App component
const App = () => {
  return <MicroHabitHealthBuilder />;
};

export default App;