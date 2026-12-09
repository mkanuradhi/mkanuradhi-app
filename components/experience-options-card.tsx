"use client";
import { useRouter } from '@/i18n/routing';
import { Alert, Badge, Button, ButtonGroup, Card, Col, Row } from "react-bootstrap";
import { useLocale, useTranslations } from "next-intl";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash, faPen, faStar, faTrash } from '@fortawesome/free-solid-svg-icons';
import { useState } from "react";
import DocumentStatus from "@/enums/document-status";
import DeleteModal from './delete-modal';
import { LANG_SI } from '@/constants/common-vars';
import { formatDateRange } from '@/utils/common-utils';
import Experience from '@/interfaces/i-experience';
import { useActivateExperienceMutation, useDeactivateExperienceMutation, useDeleteExperienceMutation } from '@/hooks/use-experiences';
import GlowLink from './GlowLink';
import "./experience-options-card.scss";

const baseTPath = 'components.ExperienceOptionsCard';

const CATEGORY_VARIANTS = {
  academic: { bg: 'primary-subtle', text: 'primary-emphasis' },
  administrative: { bg: 'warning-subtle', text: 'warning-emphasis' },
  professional: { bg: 'success-subtle', text: 'success-emphasis' },
} as const;

interface ExperienceOptionsCardProps {
  experience: Experience;
}

const ExperienceOptionsCard: React.FC<ExperienceOptionsCardProps> = ({experience}) => {
  const t = useTranslations(baseTPath);
  const locale = useLocale();
  const [deleteModalShow, setDeleteModalShow] = useState(false);
  const router = useRouter();

  const selectedTitle = locale === LANG_SI ? `'${experience.position.si}'` : `'${experience.position.en}'`;
  const isActive = experience.status === DocumentStatus.ACTIVE;

  const { mutate: deleteExperienceMutation, isPending: isPendingDelete, isError: isDeleteError, error: deleteError } = useDeleteExperienceMutation();
  const { mutate: activateExperienceMutation, isPending: isPendingActivate, isError: isActivateError, error: activateError } = useActivateExperienceMutation();
  const { mutate: deactivateExperienceMutation, isPending: isPendingDeactivate, isError: isDeactivateError, error: deactivateError } = useDeactivateExperienceMutation();

  const handleDeleteExperience = async () => {
    deleteExperienceMutation(experience.id);
    setDeleteModalShow(false)
  }

  const handleActivate = () => {
    activateExperienceMutation(experience.id);
  }

  const handleDeactivate = () => {
    deactivateExperienceMutation(experience.id);
  }

  const period = formatDateRange({
    start: experience.periodStart,
    end: experience.periodEnd,
    precision: experience.precision,
    locale,
    ongoing: experience.ongoing,
    presentLabel: t('present')
  });

  const { bg, text } = CATEGORY_VARIANTS[experience.category];

  return (
    <>
      <Card className="my-3 border-0 shadow-sm experience-options-card">
        <Card.Body className="px-4 py-3">
          <Row className="gy-2">
            {/* Left: duration (fixed position) + admin badges */}
            <Col xs={12} md={4} lg={3}>
              <div className="text-body-secondary experience-period">{period}</div>
              <div className="d-flex flex-wrap gap-1 mt-2">
                <Badge bg={bg} text={text} className="fw-medium">
                  {t(`categories.${experience.category}`)}
                </Badge>
              </div>
            </Col>

            {/* Right: English content */}
            <Col xs={12} md={8} lg={9}>
              <div className="d-flex align-items-center gap-2">
                <h5 className="experience-position mb-0">{experience.position.en}</h5>
                {experience.featured && (
                  <FontAwesomeIcon icon={faStar} className="text-warning" title={t('featured')} aria-label={t('featured')} />
                )}
              </div>
              <div className="small mt-1">
                {experience.context?.en && <span className="text-body-secondary">{experience.context.en} · </span>}
                <span className="fw-medium">{experience.organization.en}</span>
              </div>
              {experience.description?.en && <p className="mb-0 mt-2 experience-description">{experience.description.en}</p>}
              {experience.sourceUrl && (
                <GlowLink href={experience.sourceUrl} newTab={true} withArrow={true}>{experience.sourceUrl}</GlowLink>
              )}
            </Col>
          </Row>
          <Row className="py-4">
            {/* Right: Sinhala content */}
            <Col xs={12} md={{ span: 8, offset: 4 }} lg={{ span: 9, offset: 3 }}>
              <div className="d-flex align-items-center gap-2">
                <h5 className="experience-position mb-0">{experience.position.si}</h5>
                {experience.featured && (
                  <FontAwesomeIcon icon={faStar} className="text-warning" title={t('featured')} aria-label={t('featured')} />
                )}
              </div>
              <div className="small mt-1">
                {experience.context?.si && <span className="text-body-secondary">{experience.context.si} · </span>}
                <span className="fw-medium">{experience.organization.si}</span>
              </div>
              {experience.description?.si && <p className="mb-0 mt-2 experience-description">{experience.description.si}</p>}
              {experience.sourceUrl && (
                <GlowLink href={experience.sourceUrl} newTab={true} withArrow={true}>{experience.sourceUrl}</GlowLink>
              )}

              {/* Action Buttons */}
              <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
                <ButtonGroup size="sm">
                  <Button variant="secondary" aria-label={t('edit')} onClick={() => router.push(`experience/${experience.id}/edit`)}>
                    <FontAwesomeIcon icon={faPen} className="me-sm-1" />
                    <span className="d-none d-sm-inline">{t('edit')}</span>
                  </Button>
                  <Button
                    variant={isActive ? `warning` : `success`}
                    aria-label={isActive ? t('deactivate') : t('activate')}
                    onClick={isActive ? handleDeactivate : handleActivate}
                    disabled={isPendingActivate || isPendingDeactivate}
                  >
                    <FontAwesomeIcon
                      icon={isActive ? faEyeSlash : faEye}
                      className="me-sm-1"
                    />
                    <span className="d-none d-sm-inline">
                      {isActive ? t('deactivate') : t('activate')}
                    </span>
                  </Button>
                </ButtonGroup>
                <Button size="sm" variant="danger" className="ms-auto" aria-label={t('delete')} onClick={() => setDeleteModalShow(true)} disabled={isPendingDelete}>
                  <FontAwesomeIcon icon={faTrash} className="me-sm-1" />
                  <span className="d-none d-sm-inline">{t('delete')}</span>
                </Button>
              </div>

              {/* Error Alerts */}
              {isActivateError && activateError && (
                <Alert variant="danger" className="my-2" dismissible>
                  <Alert.Heading>{t('activateErrorTitle')}</Alert.Heading>
                  <p>{activateError.message}</p>
                </Alert>
              )}
              {isDeactivateError && deactivateError && (
                <Alert variant="danger" className="my-2" dismissible>
                  <Alert.Heading>{t('deactivateErrorTitle')}</Alert.Heading>
                  <p>{deactivateError.message}</p>
                </Alert>
              )}
              {isDeleteError && deleteError && (
                <Alert variant="danger" className="my-2" dismissible>
                  <Alert.Heading>{t('deleteErrorTitle')}</Alert.Heading>
                  <p>{deleteError.message}</p>
                </Alert>
              )}
            </Col>
          </Row>
        </Card.Body>
      </Card>
      <DeleteModal
        title={t('deleteModalTitle')}
        description={
          t.rich('deleteModalMessage', {
            strong: () => <strong>{selectedTitle}</strong>,
          })
        }
        cancelText={t('deleteModalCancel')}
        confirmText={t('deleteModalAccept')}
        show={deleteModalShow}
        onHide={() => setDeleteModalShow(false)}
        onConfirm={handleDeleteExperience}
      />
    </>
  )
}

export default ExperienceOptionsCard;