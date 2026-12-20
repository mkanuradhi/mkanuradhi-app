import React from 'react';
import { Col, Row } from 'react-bootstrap';
import { Link } from '@/i18n/routing';
import { getTranslations } from 'next-intl/server';

const baseTPath = 'pages.Dashboard.Experience.Id';

interface ExperienceOptionsPageProps {
  params: {
    locale: string;
    experienceId: string;
  };
}

const ExperienceOptionsPage: React.FC<ExperienceOptionsPageProps> = async ({ params }) => {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: baseTPath });
  const { experienceId } = params;

  return (
    <>
      <Row>
        <Col>
          <h1 className="my-3">{t("title", { experienceId })}</h1>
          <p>
            {t.rich("goBack", {
              link: (chunks) => <Link href="/dashboard/experience">{chunks}</Link>,
            })}
          </p>
        </Col>
      </Row>
    </>
  );
}

export default ExperienceOptionsPage;