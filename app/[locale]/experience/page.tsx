import React from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Col, Container, Row } from 'react-bootstrap';
import { LANG_EN, LANG_SI } from '@/constants/common-vars';
import { getLocalizedExperiences } from '@/services/experience-service';
import ApiErrorAlert from '@/components/api-error-alert';
import ExperiencesViewer from '@/components/experiences-viewer';

const baseTPath = 'pages.Experience';
export const revalidate = 86400; // cache for 1 day

export async function generateMetadata ({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: baseTPath });

  return {
    title: t('pageTitle'),
    description: t('pageDescription'),
    keywords: t('pageKeywords'),
    alternates: {
      canonical: `/${locale}/experience`,
      languages: {
        en: `/${LANG_EN}/experience`,
        si: `/${LANG_SI}/experience`,
      },
    },
    openGraph: {
      title: t('pageTitle'),
      description: t('pageDescription'),
      type: 'website',
      url: `/${locale}/experience`,
      siteName: 'mkanuradhi',
      locale: locale === LANG_SI ? 'si_LK' : 'en_US',
      images: [
        {
          url: '/images/og/mka.png',
          width: 1200,
          height: 630,
          alt: 'M.K.A. Ariyaratne, Senior Lecturer in Computer Science',
          type: 'image/png',
        },
        {
          url: '/images/og/mka-600.png',
          width: 600,
          height: 315,
          alt: 'M.K.A. Ariyaratne, Senior Lecturer in Computer Science',
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('pageTitle'),
      description: t('pageDescription'),
      images: ['/images/og/mka.png'],
    }
  };
};

const ExperiencePage = async () => {
  const t = await getTranslations(baseTPath);
  const locale = await getLocale();

  let lsExperiencePaginatedResult = null;
  let fetchError: unknown = null;

  try {
    lsExperiencePaginatedResult = await getLocalizedExperiences(locale, 0, 100);
  } catch (err) {
    fetchError = err;
  }

  return (
    <>
      <div className="experience">
        <Container fluid="md">
          <Row className="my-4">
            <Col>
              <section className="mb-4">
                <h1>{t('title')}</h1>
                <p style={{ lineHeight: 1.7 }}>{t('description')}</p>
              </section>
              <section>
                {fetchError ? (
                  <ApiErrorAlert error={fetchError} message={t('loadFailed')} />
                ) : (
                  <ExperiencesViewer lsExperiences={lsExperiencePaginatedResult!.items} />
                )}
              </section>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default ExperiencePage;