import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { LocalizedExperience } from '@/interfaces/i-experience';
import { formatDateRange } from '@/utils/common-utils';
import { Col, Row } from 'react-bootstrap';
import './experience-card.scss';

const baseTPath = 'components.ExperienceCard';

const getHostname = (url: string): string | null => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
};

interface ExperienceCardProps {
  experience: LocalizedExperience;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  const t = useTranslations(baseTPath);
  const locale = useLocale();
  const { position, organization, context, description, sourceUrl, featured } = experience;

  const period = formatDateRange({
    start: experience.periodStart,
    end: experience.periodEnd,
    precision: experience.precision,
    locale,
    ongoing: experience.ongoing,
    presentLabel: t('present')
  });
  const hostname = sourceUrl ? getHostname(sourceUrl) : null;

  return (
    <article className={`experience-card bg-body-tertiary rounded-3 py-3 px-3 px-md-4${featured ? ' is-featured' : ''}`}>
      <Row className="gy-1 gx-md-4">
        <Col md={4} lg={3}>
          <p className="experience-period small text-body-secondary">{period}</p>
        </Col>
        <Col md={8} lg={9}>
          <h3 className="experience-position fs-6 fw-semibold lh-base mb-1">
            {position}
            {featured && <span className="visually-hidden"> ({t('featured')})</span>}
          </h3>
          <div className="small mt-1">
            {experience.context && <span>{experience.context} · </span>}
            <span className="fw-medium">{experience.organization}</span>
          </div>
          {/* <p className="text-body-secondary">
            {context ? `${context}, ` : ''}{organization}
          </p> */}
          {description && <p className="pt-2">{description}</p>}
          {sourceUrl && (
            <a className="d-inline-block mt-2 small" href={sourceUrl} target="_blank" rel="noopener noreferrer">
              {t('source')}{hostname && ` · ${hostname}`}
              <span className="visually-hidden">: {position}</span>
            </a>
          )}
        </Col>
      </Row>
    </article>
  );
};

export default ExperienceCard;