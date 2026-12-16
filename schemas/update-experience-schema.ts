import * as yup from 'yup';
import {
  MAX_EXPERIENCE_DESCRIPTION_LENGTH,
  MAX_EXPERIENCE_TEXT_LENGTH,
  MAX_EXPERIENCE_URL_LENGTH,
} from '@/constants/validation-vars';
import { EXPERIENCE_CATEGORIES } from '@/enums/experience-enums';
import { DATE_PRECISIONS } from '@/enums/common-enums';
import { parsePartialDate } from '@/utils/common-utils';

const emptyToUndefined = (value: unknown, originalValue: unknown) =>
  originalValue === '' ? undefined : value;

export const getUpdateExperienceSchema = (t: (key: string, values?: Record<string, any>) => string) => {
  return yup.object({
    category: yup.string()
      .oneOf([...EXPERIENCE_CATEGORIES], t('categoryInvalid'))
      .required(t('categoryRequired')),

    // Localized fields

    position: yup.object({
      en: yup.string().trim()
        .max(MAX_EXPERIENCE_TEXT_LENGTH, t('positionEnTooLong', { max: MAX_EXPERIENCE_TEXT_LENGTH }))
        .required(t('positionEnRequired')),
      si: yup.string().trim()
        .max(MAX_EXPERIENCE_TEXT_LENGTH, t('positionSiTooLong', { max: MAX_EXPERIENCE_TEXT_LENGTH }))
        .notRequired(),
    }).required(),

    organization: yup.object({
      en: yup.string().trim()
        .max(MAX_EXPERIENCE_TEXT_LENGTH, t('organizationEnTooLong', { max: MAX_EXPERIENCE_TEXT_LENGTH }))
        .required(t('organizationEnRequired')),
      si: yup.string().trim()
        .max(MAX_EXPERIENCE_TEXT_LENGTH, t('organizationSiTooLong', { max: MAX_EXPERIENCE_TEXT_LENGTH }))
        .notRequired(),
    }).required(),

    context: yup.object({
      en: yup.string().trim().max(MAX_EXPERIENCE_TEXT_LENGTH, t('contextEnTooLong', { max: MAX_EXPERIENCE_TEXT_LENGTH })).notRequired(),
      si: yup.string().trim().max(MAX_EXPERIENCE_TEXT_LENGTH, t('contextSiTooLong', { max: MAX_EXPERIENCE_TEXT_LENGTH })).notRequired(),
    }).notRequired(),

    description: yup.object({
      en: yup.string().trim().max(MAX_EXPERIENCE_DESCRIPTION_LENGTH, t('descriptionEnTooLong', { max: MAX_EXPERIENCE_DESCRIPTION_LENGTH })).notRequired(),
      si: yup.string().trim().max(MAX_EXPERIENCE_DESCRIPTION_LENGTH, t('descriptionSiTooLong', { max: MAX_EXPERIENCE_DESCRIPTION_LENGTH })).notRequired(),
    }).notRequired(),

    // Period

    precision: yup.string()
      .oneOf([...DATE_PRECISIONS], t('precisionInvalid'))
      .required(t('precisionRequired')),

    ongoing: yup.boolean().default(false),

    periodStart: yup.string()
      .trim()
      .required(t('periodStartRequired'))
      .test('valid-start', t('periodStartInvalid'), (v) => !v || !!parsePartialDate(v))
      .test('start-matches-precision', t('periodStartPrecisionMismatch'), function (v) {
        const start = parsePartialDate(v);
        return !start || start.precision === this.parent.precision;   // invalid dates are reported above
      }),

    periodEnd: yup.string()
      .trim()
      .transform(emptyToUndefined)
      .nullable()
      .notRequired()
      .test('valid-end', t('periodEndInvalid'), (v) => !v || !!parsePartialDate(v))
      .test('end-matches-precision', t('periodEndPrecisionMismatch'), function (v) {
        const end = parsePartialDate(v);
        return !end || end.precision === this.parent.precision;
      })
      .test('ongoing-has-no-end', t('periodEndNotAllowedWhenOngoing'), function (v) {
        return !(this.parent.ongoing && v);
      })
      .test('end-not-before-start', t('periodEndBeforeStart'), function (v) {
        const start = parsePartialDate(this.parent.periodStart);
        const end = parsePartialDate(v);
        return !start || !end || end.date >= start.date;
      }),

    // Links & display

    sourceUrl: yup.string()
      .trim()
      .url(t('urlMustBeValid'))
      .matches(/^https?:\/\//i, t('urlMustBeHttp'))
      .max(MAX_EXPERIENCE_URL_LENGTH, t('urlTooLong', { max: MAX_EXPERIENCE_URL_LENGTH }))
      .transform(emptyToUndefined)
      .nullable()
      .notRequired(),

    featured: yup.boolean().default(false),

    // Version — always required on update            
    v: yup.number()
      .integer()
      .min(0)
      .required(t('versionRequired')),
  });
};