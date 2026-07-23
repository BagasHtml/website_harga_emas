import React from "react";

interface Props {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const SectionHeading: React.FC<Props> = ({ id, eyebrow, title, description, action }) => (
  <div id={id} className="flex flex-wrap items-end justify-between gap-4 mb-6 scroll-mt-20">
    <div>
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-wider text-dev-blue mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl font-normal text-ink-900 tracking-tight">{title}</h2>
      {description && <p className="mt-2 text-ink-500 max-w-2xl">{description}</p>}
    </div>
    {action && <div className="flex items-center gap-2">{action}</div>}
  </div>
);