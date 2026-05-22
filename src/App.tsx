import { useEffect, useState } from 'react';
import { fetchOSFLogs, fetchOSFNodeMetadata, fetchOSFRegistrations } from './lib/osf';
import { OSFLogNode, OSFNode, OSFRegistrationNode } from './types';
import { Header } from './components/Header';
import { Milestones } from './components/Milestones';
import { Timeline } from './components/Timeline';
import { ShieldAlert, Loader2 } from 'lucide-react';

export default function App() {
  const [metadata, setMetadata] = useState<OSFNode | null>(null);
  const [registrations, setRegistrations] = useState<OSFRegistrationNode[]>([]);
  const [logs, setLogs] = useState<OSFLogNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function initData() {
      try {
        setLoading(true);
        const [metaData, regsData, logsData] = await Promise.all([
          fetchOSFNodeMetadata(),
          fetchOSFRegistrations(),
          fetchOSFLogs()
        ]);
        
        setMetadata(metaData);
        setRegistrations(regsData);
        setLogs(logsData);
      } catch (err: any) {
        setError(err.message || 'Failed to sync with OSF API. Please ensure network connectivity.');
      } finally {
        setLoading(false);
      }
    }

    initData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
        <p className="text-[10px] font-mono text-[#555] uppercase tracking-widest">
          Synchronizing OSF Telemetry...
        </p>
      </div>
    );
  }

  if (error || !metadata) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#0a0a0a] p-8 rounded-sm border border-[#1a1a1a] shadow-sm text-center">
          <div className="w-12 h-12 bg-red-950/20 text-red-500 border border-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h2 className="text-sm font-semibold text-[#f5f5f5] mb-2 uppercase tracking-wide">Synchronization Failed</h2>
          <p className="text-xs text-[#888] font-mono mb-6 leading-relaxed">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[#1a1a1a] border border-[#333] text-[#aaa] rounded-sm text-xs font-mono hover:bg-[#222] transition-colors uppercase tracking-widest"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e5e5] font-sans selection:bg-[#222] selection:text-[#f5f5f5]">
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <Header metadata={metadata} />
        
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <Milestones registrations={registrations} />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Timeline logs={logs} />
          </div>
        </main>
        
        <footer className="mt-24 pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between text-[10px] tracking-widest text-[#444] uppercase">
          <p>
            Project SPARK Scientific Showcase &copy; {new Date().getFullYear()}
          </p>
          <p className="mt-2 sm:mt-0 flex gap-8">
            <span className="hidden md:inline">Resilience Layer: Active</span>
            <span className="hidden md:inline">Security: Enterprise-Independent</span>
            <span>Powered by OSF API v2</span>
          </p>
        </footer>
      </div>
    </div>
  );
}
