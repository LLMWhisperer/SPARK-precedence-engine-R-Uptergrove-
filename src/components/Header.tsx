import { OSFNode } from '../types';
import { ExternalLink, CheckCircle } from 'lucide-react';
import Markdown from 'react-markdown';
import { format } from 'date-fns';

export function Header({ metadata }: { metadata: OSFNode }) {
  const { title, description, date_created, tags } = metadata.attributes;

  return (
    <header className="mb-16 border-b border-[#222] pb-16">
      <div className="flex items-center space-x-3 mb-6">
        <div className="px-3 py-1 bg-[#1a1a1a] border border-[#333] text-[#aaa] text-[11px] font-mono rounded flex items-center">
          <CheckCircle className="w-3 h-3 mr-2 text-green-500" />
          VERIFIED OSF NODE
        </div>
        <a 
          href={metadata.links.html}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-mono text-[#555] hover:text-[#bbb] flex items-center transition-colors uppercase tracking-widest"
        >
          {metadata.links.html}
          <ExternalLink className="w-3 h-3 ml-1" />
        </a>
      </div>

      <h1 className="text-4xl sm:text-5xl font-serif italic tracking-tight text-[#f5f5f5] mb-6 leading-tight">
        {title}
      </h1>

      <div className="flex flex-wrap items-center text-xs font-mono text-[#888] mb-10 gap-x-6 gap-y-2">
        <span className="flex items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>
          Project SPARK
        </span>
        <span>
          Created: {format(new Date(date_created), 'MMM dd, yyyy')}
        </span>
        <span className="px-2 py-0.5 bg-[#1a1a1a] border border-[#333] rounded text-[#aaa] text-[11px]">
          DOI: 10.17605/OSF.IO/FZ2AH
        </span>
      </div>

      <div className="prose prose-invert max-w-4xl prose-headings:font-serif prose-h1:text-2xl prose-h1:font-normal prose-h2:text-xl prose-h2:font-normal prose-a:text-green-500 text-[#bbb] text-sm leading-relaxed">
        <Markdown>{description}</Markdown>
      </div>

      {tags && tags.length > 0 && (
        <div className="mt-12 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 bg-[#0a0a0a] text-[#aaa] text-[10px] uppercase tracking-widest rounded-sm border border-[#1a1a1a]">
              {tag}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}
