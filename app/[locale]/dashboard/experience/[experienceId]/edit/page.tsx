import React from 'react';
import { Col, Row } from 'react-bootstrap';
import { getTranslations } from 'next-intl/server';
import UpdateExperienceForm from '@/components/update-experience-form';

const baseTPath = 'pages.Dashboard.Experience.Edit';

export async function generateMetadata({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: baseTPath });

  return {
    title: t('title'),
    robots: {
      index: false,
      follow: false,
    },
  };
}

interface EditExperiencePageProps {
  params: {
    locale: string;
    experienceId: string;
  };
}

const EditExperiencePage = async ({ params }: EditExperiencePageProps) => {
  const { locale, experienceId } = params;
  const t = await getTranslations({ locale, namespace: baseTPath });

  return (
    <>
      <Row>
        <Col>
          <h1>{t('title')}</h1>
        </Col>
      </Row>
      <UpdateExperienceForm experienceId={experienceId} />
    </>
  );
};

export default EditExperiencePage;