import React from 'react';

interface SectionAnchorProps {
  id: string;
  children?: React.ReactNode;
}

export default function SectionAnchor({ id, children }: SectionAnchorProps) {
  return (
    <div id={id} className="scroll-mt-20" tabIndex={-1}>
      {children}
    </div>
  );
}
