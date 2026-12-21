"use client";
import React, { useId, useState } from 'react';
import { Button } from 'react-bootstrap';
import { useTranslations } from 'next-intl';
import { LocalizedExperience } from '@/interfaces/i-experience';
import ExperienceCard from './experience-card';
import './experience-group.scss';

const baseTPath = 'components.ExperienceGroup';
const INITIAL_COUNT = 3;

interface ExperienceGroupProps {
  title: string;
  items: LocalizedExperience[];
}

const ExperienceGroup: React.FC<ExperienceGroupProps> = ({ title, items }) => {
  const t = useTranslations(baseTPath);
  const listId = useId();
  const [expanded, setExpanded] = useState(false);

  const shouldCollapse = items.length > INITIAL_COUNT + 1;
  const hiddenCount = items.length - INITIAL_COUNT;
  const visibleItems = expanded || !shouldCollapse ? items : items.slice(0, INITIAL_COUNT);

  return (
    <section className="experience-group mb-4">
      <h2 className="fs-3 mb-3">
        {title}
        <span className="experience-group-count fs-6 fw-semibold ms-3">{items.length}</span>
      </h2>
      <ul id={listId} className="list-unstyled d-grid gap-3 mb-0" role="list">
        {visibleItems.map((item) => (
          <li key={item.id}>
            <ExperienceCard experience={item} />
          </li>
        ))}
      </ul>
      {shouldCollapse && (
        <Button
          variant="link"
          className="experience-group-toggle p-0 mt-3"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? t('showLess') : t('showMore', { count: hiddenCount })}
        </Button>
      )}
    </section>
  );
};

export default ExperienceGroup;