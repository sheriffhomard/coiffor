import type { Source } from '../types';

export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <ul className="source-list">
      {sources.map((source) => (
        <li key={`${source.institution}-${source.url}`}>
          <a href={source.url} target="_blank" rel="noreferrer">{source.titre}</a>
          <span>{source.institution}</span>
          {source.note && <small>{source.note}</small>}
        </li>
      ))}
    </ul>
  );
}
