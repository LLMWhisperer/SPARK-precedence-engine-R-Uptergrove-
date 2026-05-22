import { OSFRegistrationNode } from '../types';
import { Archive, ArrowRight, BookOpen } from 'lucide-react';
import { format } from 'date-fns';

export function Milestones({ registrations }: { registrations: OSFRegistrationNode[] }) {
  if (!registrations || registrations.length === 0) {
    return (
      <section className="mb-16">
      <h2 className="text-xs uppercase tracking-widest text-[#aaa] border-b border-[#1a1a1a] pb-3 mb-6 font-serif">
        Registrations & Precedence
      </h2>
      <div className="p-8 border border-[#1a1a1a] rounded-sm bg-[#0a0a0a] text-center text-[#555] text-xs">
        No immutable registrations found.
      </div>
    </section>
  );
}

return (
  <section className="mb-16">
    <h2 className="text-xs uppercase tracking-widest text-[#aaa] border-b border-[#1a1a1a] pb-3 mb-6 font-serif">
      Milestones & Immutable Precedence
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {registrations.map((reg) => (
        <div key={reg.id} className="group p-5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-sm hover:border-[#333] transition-colors shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono text-[#555] uppercase tracking-widest bg-transparent">
              {format(new Date(reg.attributes.date_registered), 'MMM dd, yyyy')}
            </span>
            <BookOpen className="w-4 h-4 text-[#333] group-hover:text-[#666] transition-colors" />
          </div>
          <h3 className="text-sm font-medium text-[#f5f5f5] mb-2 leading-snug font-serif">
            {reg.attributes.title}
          </h3>
          <p className="text-xs text-[#bbb] line-clamp-3 mb-6">
            {reg.attributes.description || 'No abstract provided for this registration snapshot.'}
          </p>
          <a 
            href={reg.links.html}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-[11px] font-medium text-[#777] hover:text-[#aaa] tracking-wider uppercase"
          >
            View immutable record
            <ArrowRight className="w-3 h-3 ml-1.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      ))}
    </div>
  </section>
);
}
