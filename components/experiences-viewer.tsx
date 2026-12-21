"use client";
import React from 'react';
import { LocalizedExperience } from '@/interfaces/i-experience';
import { useTranslations } from 'next-intl';
import ExperienceGroup from './experience-group';

const baseTPath = 'components.ExperiencesViewer';

const CATEGORY_ORDER = ['academic', 'administrative', 'professional'] as const;
const KNOWN_CATEGORIES: readonly string[] = CATEGORY_ORDER;

// filter() keeps the API's order (newest start date first), so no re-sorting is needed
const groupByCategory = (items: LocalizedExperience[]) => {
  const groups: { category: string; items: LocalizedExperience[] }[] = CATEGORY_ORDER
    .map((category) => ({ category, items: items.filter((item) => `${item.category}` === category) }))
    .filter((group) => group.items.length > 0);

  const others = items.filter((item) => !KNOWN_CATEGORIES.includes(`${item.category}`));
  return others.length > 0 ? [...groups, { category: 'other', items: others }] : groups;
};

interface ExperiencesViewerProps {
  lsExperiences: LocalizedExperience[];
}

const ExperiencesViewer: React.FC<ExperiencesViewerProps> = ({lsExperiences}) => {
  const t = useTranslations(baseTPath);
  const groups = groupByCategory(lsExperiences);

  if (groups.length === 0) {
    return <p className="text-body-secondary">{t('empty')}</p>;
  }

  return (
  <div>
    {groups.map(({ category, items }) => (
      <ExperienceGroup key={category} title={t(`categories.${category}`)} items={items} />
    ))}
  </div>
);
}

export default ExperiencesViewer;