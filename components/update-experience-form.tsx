"use client";
import { UpdateExperienceDto } from "@/dtos/experience-dto";
import { useExperienceByIdQuery, useUpdateExperienceMutation } from "@/hooks/use-experiences";
import { Link, useRouter } from "@/i18n/routing";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import LoadingContainer from "./loading-container";
import { Form as BootstrapForm, Button, Col, Nav, Row } from "react-bootstrap";
import { getUpdateExperienceSchema } from "@/schemas/update-experience-schema";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleNotch, faPaperPlane, faXmark } from "@fortawesome/free-solid-svg-icons";
import RequiredFormLabel from "./required-form-label";
import { EXPERIENCE_CATEGORIES } from "@/enums/experience-enums";
import { MAX_EXPERIENCE_DESCRIPTION_LENGTH } from "@/constants/validation-vars";
import { changeDatePrecision, toPartialDateString } from "@/utils/common-utils";
import { DATE_PRECISIONS, DatePrecision } from "@/enums/common-enums";

// intentionally use NewExperienceForm translation namespace for UpdateExperienceForm, since the fields are the same
const baseTPath = 'components.NewExperienceForm';

const SafeErrorMessage = ({ name }: { name: string }) => (
  <ErrorMessage name={name}>
    {(msg) =>
      typeof msg === 'string' ? (
        <p className="text-danger mt-1">{msg}</p>
      ) : null
    }
  </ErrorMessage>
);

const dateInputProps = {
  year:  { type: 'text', inputMode: 'numeric', maxLength: 4, placeholder: 'YYYY' },
  month: { type: 'month', placeholder: 'YYYY-MM' },
  day:   { type: 'date' },
} as const;

interface UpdateExperienceFormProps {
  experienceId: string;
}

const UpdateExperienceForm: React.FC<UpdateExperienceFormProps> = ({ experienceId }) => {
  const t = useTranslations(baseTPath);
  const router = useRouter();
  const [activeLocale, setActiveLocale] = useState<'en' | 'si'>('en');

  const { data: experience, isPending, isError, isFetching, error } = useExperienceByIdQuery(experienceId);
  const { mutateAsync: updateExperienceMutation, isPending: isPendingUpdate } = useUpdateExperienceMutation();

  const initialValues = useMemo(() => {
    if (!experience) return null;
    return {
      category:     experience.category,

      position:     { en: experience.position.en ?? '', si: experience.position.si ?? '' },
      organization: { en: experience.organization.en ?? '', si: experience.organization.si ?? '' },
      context:      { en: experience.context?.en ?? '', si: experience.context?.si ?? '' },
      description:  { en: experience.description?.en ?? '', si: experience.description?.si ?? '' },

      periodStart:  toPartialDateString(experience.periodStart, experience.precision),
      periodEnd:    toPartialDateString(experience.periodEnd, experience.precision),
      precision:    experience.precision,
      ongoing:      experience.ongoing,

      sourceUrl:    experience.sourceUrl ?? '',
      featured:     experience.featured,

      v:            experience.v,
    };
  }, [experience]);

  const handleSubmit = async (
    values: NonNullable<typeof initialValues>,
    actions: { setStatus: (status: any) => void; setSubmitting: (isSubmitting: boolean) => void }
  ) => {
    const experienceDto: UpdateExperienceDto = {
      category:     values.category,

      position:     { en: values.position.en.trim(),     si: values.position.si.trim()     || undefined },
      organization: { en: values.organization.en.trim(), si: values.organization.si.trim() || undefined },
      context:      { en: values.context.en.trim(),      si: values.context.si.trim()      || undefined },
      description:  { en: values.description.en.trim(),  si: values.description.si.trim()  || undefined },


      periodStart:  values.periodStart,
      periodEnd:    values.ongoing ? null : (values.periodEnd || null),
      precision:    values.precision,
      ongoing:      values.ongoing,

      sourceUrl:    values.sourceUrl?.trim() || null,
      featured:     values.featured,
      v:            values.v,
    };

    try {
      await updateExperienceMutation({ id: experienceId, experienceDto });
      router.push(`/dashboard/experience`);
    } catch (error: any) {
      actions.setStatus({ error: error.message || 'Failed to update experience.' });
    } finally {
      actions.setSubmitting(false);
    }
  }

  // Loading / error states

  if (isPending || isFetching) return <LoadingContainer />;

  if (isError && error) {
    return (
      <Row><Col>
        <p className="text-danger">{error.message}</p>
      </Col></Row>
    );
  }

  if (!experience || !initialValues) return null;

  return (
    <Row className="my-3">
      <Col>
        <Formik
          initialValues={initialValues}
          validationSchema={getUpdateExperienceSchema(t)}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting, status }) => (
            <Form>
              <fieldset disabled={isSubmitting}>

                {/* ── Locale tabs ─────────────────────────────────────────── */}
                <Nav
                  variant="tabs"
                  className="mb-4"
                  activeKey={activeLocale}
                  onSelect={(key) => setActiveLocale(key as 'en' | 'si')}
                >
                  <Nav.Item>
                    <Nav.Link eventKey="en">{t('localeTabEnTitle')}</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="si">{t('localeTabSiTitle')}</Nav.Link>
                  </Nav.Item>
                </Nav>

                {/* ── Position ───────────────────────────────────────────────── */}
                {activeLocale === 'en' && (
                  <BootstrapForm.Group className="mb-4" controlId="formPositionEn">
                    <RequiredFormLabel>{t('positionEnLabel')}</RequiredFormLabel>
                    <Field name="position.en" type="text" placeholder={t('positionEnPlaceholder')} className="form-control" />
                    <ErrorMessage name="position.en" component="p" className="text-danger mt-1" />
                  </BootstrapForm.Group>
                )}
                {activeLocale === 'si' && (
                  <BootstrapForm.Group className="mb-4" controlId="formPositionSi">
                    <BootstrapForm.Label>{t('positionSiLabel')}</BootstrapForm.Label>
                    <Field name="position.si" type="text" placeholder={t('positionSiPlaceholder')} className="form-control" />
                    <ErrorMessage name="position.si" component="p" className="text-danger mt-1" />
                  </BootstrapForm.Group>
                )}

                {/* ── Context ───────────────────────────────────────────────── */}
                {activeLocale === 'en' && (
                  <BootstrapForm.Group className="mb-4" controlId="formContextEn">
                    <BootstrapForm.Label>{t('contextEnLabel')}</BootstrapForm.Label>
                    <Field name="context.en" type="text" placeholder={t('contextEnPlaceholder')} className="form-control" />
                    <ErrorMessage name="context.en" component="p" className="text-danger mt-1" />
                  </BootstrapForm.Group>
                )}
                {activeLocale === 'si' && (
                  <BootstrapForm.Group className="mb-4" controlId="formContextSi">
                    <BootstrapForm.Label>{t('contextSiLabel')}</BootstrapForm.Label>
                    <Field name="context.si" type="text" placeholder={t('contextSiPlaceholder')} className="form-control" />
                    <ErrorMessage name="context.si" component="p" className="text-danger mt-1" />
                  </BootstrapForm.Group>
                )}

                {/* ── Organization ───────────────────────────────────────────────── */}
                {activeLocale === 'en' && (
                  <BootstrapForm.Group className="mb-4" controlId="formOrganizationEn">
                    <RequiredFormLabel>{t('organizationEnLabel')}</RequiredFormLabel>
                    <Field name="organization.en" type="text" placeholder={t('organizationEnPlaceholder')} className="form-control" />
                    <ErrorMessage name="organization.en" component="p" className="text-danger mt-1" />
                  </BootstrapForm.Group>
                )}
                {activeLocale === 'si' && (
                  <BootstrapForm.Group className="mb-4" controlId="formOrganizationSi">
                    <BootstrapForm.Label>{t('organizationSiLabel')}</BootstrapForm.Label>
                    <Field name="organization.si" type="text" placeholder={t('organizationSiPlaceholder')} className="form-control" />
                    <ErrorMessage name="organization.si" component="p" className="text-danger mt-1" />
                  </BootstrapForm.Group>
                )}

                {/* ── Description ─────────────────────────────────────────── */}
                {activeLocale === 'en' && (
                  <BootstrapForm.Group className="mb-4" controlId="formDescriptionEn">
                    <BootstrapForm.Label>{t('descriptionEnLabel')}</BootstrapForm.Label>
                    <Field name="description.en" as="textarea" rows={3} placeholder={t('descriptionEnPlaceholder')} className="form-control auto-grow" />
                    <BootstrapForm.Text className="text-muted">{t('descriptionEnHelp', { max: MAX_EXPERIENCE_DESCRIPTION_LENGTH })}</BootstrapForm.Text>
                    <ErrorMessage name="description.en" component="p" className="text-danger mt-1" />
                  </BootstrapForm.Group>
                )}
                {activeLocale === 'si' && (
                  <BootstrapForm.Group className="mb-4" controlId="formDescriptionSi">
                    <BootstrapForm.Label>{t('descriptionSiLabel')}</BootstrapForm.Label>
                    <Field name="description.si" as="textarea" rows={3} placeholder={t('descriptionSiPlaceholder')} className="form-control auto-grow" />
                    <BootstrapForm.Text className="text-muted">{t('descriptionSiHelp', { max: MAX_EXPERIENCE_DESCRIPTION_LENGTH })}</BootstrapForm.Text>
                    <ErrorMessage name="description.si" component="p" className="text-danger mt-1" />
                  </BootstrapForm.Group>
                )}

                {/* ── Category ───────────────────────────────────────────── */}
                <BootstrapForm.Group className="mb-3" controlId={`formCategory`}>
                  <RequiredFormLabel>{t('categoryLabel')}</RequiredFormLabel>
                  <Field as="select" name={`category`} className="form-select">
                    {EXPERIENCE_CATEGORIES.map(category => (
                      <option key={category} value={category}>
                        {String(t(`experienceCategory.${category}`))}
                      </option>
                    ))}
                  </Field>
                  <SafeErrorMessage name={`category`} />
                </BootstrapForm.Group>

                {/* ── Period ─────────────────────────────────────────────── */}
                <Row>
                  <Col md={4}>
                    <BootstrapForm.Group className="mb-3" controlId="formPrecision">
                      <RequiredFormLabel>{t('precisionLabel')}</RequiredFormLabel>
                      <Field
                        as="select"
                        name="precision"
                        className="form-select"
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                          const precision = e.target.value as DatePrecision;
                          setFieldValue('precision', precision);
                          setFieldValue('periodStart', changeDatePrecision(values.periodStart, precision));
                          setFieldValue('periodEnd', changeDatePrecision(values.periodEnd, precision));
                        }}
                      >
                        {DATE_PRECISIONS.map(p => (
                          <option key={p} value={p}>{String(t(`precisionOptions.${p}`))}</option>
                        ))}
                      </Field>
                      <BootstrapForm.Text className="text-muted">{t('precisionHelp')}</BootstrapForm.Text>
                      <SafeErrorMessage name="precision" />
                    </BootstrapForm.Group>
                  </Col>

                  <Col md={4}>
                    <BootstrapForm.Group className="mb-3" controlId="formPeriodStart">
                      <RequiredFormLabel>{t('periodStartLabel')}</RequiredFormLabel>
                      <Field
                        key={values.precision}
                        name="periodStart"
                        className="form-control"
                        {...dateInputProps[values.precision]}
                      />
                      <SafeErrorMessage name="periodStart" />
                    </BootstrapForm.Group>
                  </Col>

                  <Col md={4}>
                    <BootstrapForm.Group className="mb-3" controlId="formPeriodEnd">
                      <BootstrapForm.Label>{t('periodEndLabel')}</BootstrapForm.Label>
                      <Field
                        key={values.precision}
                        name="periodEnd"
                        className="form-control"
                        disabled={values.ongoing}
                        {...dateInputProps[values.precision]}
                      />
                      <BootstrapForm.Text className="text-muted">{t('periodEndHelp')}</BootstrapForm.Text>
                      <SafeErrorMessage name="periodEnd" />
                    </BootstrapForm.Group>
                  </Col>
                </Row>

                <BootstrapForm.Check
                  type="switch"
                  id="formOngoing"
                  className="mb-4"
                  label={t('ongoingLabel')}
                  checked={values.ongoing}
                  onChange={(e) => {
                    setFieldValue('ongoing', e.target.checked);
                    if (e.target.checked) setFieldValue('periodEnd', '');   // an ongoing item has no end date
                  }}
                />

                {/* ── Source link ─────────────────────────────────────────── */}
                <BootstrapForm.Group className="mb-4" controlId="formSourceUrl">
                  <BootstrapForm.Label>{t('sourceUrlLabel')}</BootstrapForm.Label>
                  <Field name="sourceUrl" type="url" placeholder={t('sourceUrlPlaceholder')} className="form-control" />
                  <SafeErrorMessage name="sourceUrl" />
                </BootstrapForm.Group>

                {/* ── Featured ────────────────────────────────────────────── */}
                <BootstrapForm.Group className="mb-3" controlId="formFeatured">
                  <BootstrapForm.Check
                    type="switch"
                    id="formFeatured"
                    label={t('featuredLabel')}
                    checked={values.featured}
                    onChange={(e) => setFieldValue('featured', e.target.checked)}
                  />
                  <BootstrapForm.Text className="text-muted">{t('featuredHelp')}</BootstrapForm.Text>
                </BootstrapForm.Group>

              </fieldset>

              {/* ── Form actions ─────────────────────────────────────────── */}
              <div className="d-flex justify-content-between mt-4">
                <Link href={`/dashboard/experience`}>
                  <Button variant="secondary" type="button">
                    <FontAwesomeIcon icon={faXmark} className="me-1" /> {t('cancel')}
                  </Button>
                </Link>
                <Button variant="success" type="submit" disabled={isSubmitting || isPendingUpdate}>
                  {isSubmitting || isPendingUpdate ? (
                    <>
                      <FontAwesomeIcon icon={faCircleNotch} className="me-1" spin /> {t('submitting')}
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faPaperPlane} className="me-1" /> {t('submit')}
                    </>
                  )}
                </Button>
              </div>

              {status?.error && (
                <div className="alert alert-danger mt-3">{status.error}</div>
              )}
            </Form>
          )}
        </Formik>
      </Col>
    </Row>
  );
}

export default UpdateExperienceForm;