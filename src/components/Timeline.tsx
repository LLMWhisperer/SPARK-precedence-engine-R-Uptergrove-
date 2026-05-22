import { OSFLogNode } from '../types';
import { Activity, Clock } from 'lucide-react';
import { format } from 'date-fns';

export function Timeline({ logs }: { logs: OSFLogNode[] }) {
  if (!logs || logs.length === 0) {
    return null;
  }

  // Filter and sort logs to show a clean timeline
  const sortedLogs = [...logs].sort((a, b) => 
    new Date(b.attributes.date).getTime() - new Date(a.attributes.date).getTime()
  );

  return (
    <section className="bg-[#080808] border border-[#151515] rounded-sm flex flex-col">
      <div className="p-5 border-b border-[#151515] flex justify-between items-center">
        <h2 className="text-xs uppercase tracking-widest text-[#aaa] font-serif">
          Activity Timeline
        </h2>
        <span className="text-[10px] text-[#555] font-mono">
          {sortedLogs.length} events recorded
        </span>
      </div>

      <div className="p-5 flex flex-col gap-4">
        {sortedLogs.map((log, i) => {
          const isHighlight = log.attributes.action.includes('registration');
          const borderClass = isHighlight ? 'border-green-900' : 'border-[#222]';
          const bgClass = isHighlight ? 'bg-green-950/10' : '';
          const textTopClass = isHighlight ? 'text-green-700' : 'text-[#555]';
          const textMainClass = isHighlight ? 'text-green-100' : 'text-[#ccc]';

          return (
            <div key={log.id} className={`border-l-2 ${borderClass} pl-4 py-1 ${bgClass}`}>
              <div className={`text-[10px] ${textTopClass} font-mono mb-1`}>
                {format(new Date(log.attributes.date), "yyyy-MM-dd'T'HH:mm:ss'Z'")}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-1">
                <p className={`text-xs font-medium ${textMainClass} capitalize`}>
                  {log.attributes.action.replace(/_/g, ' ')}
                </p>
              </div>
              
              {/* Show parameters context if available */}
              {log.attributes.params && Object.keys(log.attributes.params).length > 0 && (
                <div className="mt-2 inline-flex flex-wrap gap-2 text-[10px] text-[#666] bg-[#0a0a0a] border border-[#1a1a1a] px-3 py-2 rounded-sm">
                  {Object.entries(log.attributes.params).map(([key, val]) => {
                    if (typeof val === 'string' && key !== 'node') {
                      return (
                        <span key={key} className="bg-[#111] border border-[#222] px-1.5 py-0.5 rounded-sm text-[#888]">
                          <span className="font-medium mr-1 uppercase text-[#444]">{key}:</span> 
                          {val.length > 30 ? val.substring(0, 30) + '...' : val}
                        </span>
                      );
                    }
                    return null;
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
