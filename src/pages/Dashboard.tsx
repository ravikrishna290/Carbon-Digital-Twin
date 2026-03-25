import { useState, useEffect, useRef } from 'react';
import { LeftPanel } from '../components/LeftPanel';
import { RightPanel } from '../components/RightPanel';
import { MapArea } from '../components/MapArea';
import type { Hotspot, Intervention, InterventionType } from '../engines/co2Calculator';
import { generateInitialHotspots, fetchLiveRealTimeData } from '../services/dataService';
import { getAIInsights } from '../services/aiService';
import type { AIInsights } from '../services/aiService';

export const Dashboard = () => {
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [interventions, setInterventions] = useState<Intervention[]>([]);
  const [activeIntervention, setActiveIntervention] = useState<InterventionType | null>(null);
  
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [historyData, setHistoryData] = useState<{ time: string; avgCo2: number }[]>([]);
  const [currentAvgScore, setCurrentAvgScore] = useState<number>(0);
  const [aiInsights, setAiInsights] = useState<AIInsights | null>(null);

  const hotspotsRef = useRef<Hotspot[]>([]);
  const interventionsRef = useRef<Intervention[]>([]);

  useEffect(() => {
    interventionsRef.current = interventions;
  }, [interventions]);

  const updateAggregates = (data: Hotspot[]) => {
    if(data.length === 0) return;
    const avg = data.reduce((acc, h) => acc + h.co2Score, 0) / data.length;
    setCurrentAvgScore(avg);
    
    setHistoryData(prev => {
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const newHistory = [...prev, { time: timeStr, avgCo2: Math.round(avg) }];
      if (newHistory.length > 30) newHistory.shift();
      return newHistory;
    });
  };

  useEffect(() => {
    const initial = generateInitialHotspots();
    setHotspots(initial);
    hotspotsRef.current = initial;
    updateAggregates(initial);
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (hotspotsRef.current.length === 0) return;
      setIsRefreshing(true);
      try {
        const newData = await fetchLiveRealTimeData(hotspotsRef.current, interventionsRef.current);
        setHotspots(newData);
        hotspotsRef.current = newData;
        setLastUpdated(new Date());
        updateAggregates(newData);
      } catch (e) {
        console.error("Failed to fetch live data", e);
      } finally {
        setIsRefreshing(false);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let isSubscribed = true;
    const fetchAI = async () => {
      if (hotspotsRef.current.length === 0) return;
      const insights = await getAIInsights(hotspotsRef.current);
      if(isSubscribed) setAiInsights(insights);
    };
    setTimeout(fetchAI, 1000);
    const aiInterval = setInterval(fetchAI, 15000);
    return () => {
      isSubscribed = false;
      clearInterval(aiInterval);
    };
  }, []);

  const handleMapClick = (lat: number, lng: number) => {
    if (!activeIntervention) return;
    const newInv: Intervention = {
      id: `inv-${Date.now()}`,
      type: activeIntervention,
      lat,
      lng
    };
    setInterventions(prev => [...prev, newInv]);
    setActiveIntervention(null); // Deselect after placing
  };

  return (
    <div className="w-full h-screen flex bg-black overflow-hidden relative font-sans">
      <LeftPanel lastUpdated={lastUpdated} isRefreshing={isRefreshing} />
      <MapArea 
        hotspots={hotspots} 
        interventions={interventions} 
        onMapClick={handleMapClick}
        isPlacing={activeIntervention !== null}
      />
      <RightPanel 
        historyData={historyData} 
        currentAvgScore={currentAvgScore} 
        aiInsights={aiInsights} 
        activeIntervention={activeIntervention}
        setActiveIntervention={setActiveIntervention}
        interventionsCount={interventions.length}
      />
    </div>
  );
};
