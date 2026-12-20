import React from 'react';
import { Col, Row } from 'react-bootstrap';
import { getTranslations } from 'next-intl/server';
import NewBulkExperienceFormContainer from '@/components/new-bulk-experience-form-container';

const baseTPath = 'pages.Dashboard.Experience.New.Bulk';

export async function generateMetadata ({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: baseTPath });

  return {
    title: t('title'),
    robots: {
      index: false,
      follow: false,
    },
  };
};

interface NewBulkExperiencePageProps {
  params: { locale: string };
}

const NewBulkExperiencePage = async ({ params }: NewBulkExperiencePageProps) => {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: baseTPath });

  return (
    <>
      <Row>
        <Col>
          <h1>{t('title')}</h1>
        </Col>
      </Row>
      <NewBulkExperienceFormContainer />
    </>
  )
}

export default NewBulkExperiencePage;