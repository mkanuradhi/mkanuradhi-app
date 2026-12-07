import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Button, Col, Row } from 'react-bootstrap';
import { Link } from '@/i18n/routing';
import { auth } from "@clerk/nextjs/server";
import ExperiencesTable from '@/components/experiences-table';
import { getExperiences } from '@/services/experience-service';

const baseTPath = 'pages.Dashboard.Experience';

export async function generateMetadata ({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: baseTPath });

  return {
    title: t('pageTitle'),
    robots: {
      index: false,
      follow: false,
    },
  };
};

const ExperiencesPage = async ({ params }: { params: { locale: string } }) => {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: baseTPath });
  const { getToken } = await auth();
  const token = (await getToken()) ?? '';

  const initialPaginatedResult = await getExperiences(0, 10, token);

  return (
    <>
      <Row>
        <Col>
          <h1>{t('title')}</h1>
        </Col>
      </Row>
      <Row className="mb-2">
        <Col>
          <Link href={`/dashboard/experience/new/bulk`}>
            <Button>
              <i className="bi bi-collection me-3"></i>{ t('addNewBulk') }
            </Button>
          </Link>
        </Col>
      </Row>
      <Row>
        <Col>
          <ExperiencesTable initialExperiences={initialPaginatedResult} />
        </Col>
      </Row>
    </>
  )
}

export default ExperiencesPage;