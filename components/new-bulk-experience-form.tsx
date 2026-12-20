"use client";
import { FC, useEffect, useState } from "react";
import { BulkCreateExperienceResponse } from "@/interfaces/i-experience";
import { useTranslations } from "next-intl";
import { CreateExperienceDto } from "@/dtos/experience-dto";
import { useCreateBulkExperiencesMutation } from "@/hooks/use-experiences";
import { useFileUpload } from "@/hooks/use-file-upload";
import { Accordion, Alert, Button, Spinner } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { EXPERIENCE_CATEGORIES } from "@/enums/experience-enums";
import { DATE_PRECISIONS } from "@/enums/common-enums";
import { useRouter } from "@/i18n/routing";

const baseTPath = 'components.NewBulkExperienceForm';
const MAX_FILE_SIZE = 1024 * 1024; // 1 MB

type ParseErrorKey = 'invalidJson' | 'notArray' | 'empty' | 'readFailed';
type ParseResult = { items: CreateExperienceDto[] } | { error: ParseErrorKey };

// Accepts either [ {...}, {...} ] or { "items": [ ... ] }
const parseItems = (text: string): ParseResult => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { error: 'invalidJson' };
  }
  const items = Array.isArray(parsed) ? parsed : (parsed as { items?: unknown })?.items;
  if (!Array.isArray(items)) return { error: 'notArray' };
  if (items.length === 0) return { error: 'empty' };
  return { items: items as CreateExperienceDto[] };
};

const TEMPLATE_ITEMS = [
  {
    category: EXPERIENCE_CATEGORIES[0],
    position:     {
      en: "Coordinator",
      si: "සම්බන්ධීකාරක"
    },
    context:      {
      en: "Strategic Development Committee, Faculty of Management",
      si: "උපායමාර්ගික සංවර්ධන කමිටුව, කළමනාකරණ පීඨය"
    },
    organization: { 
      en: "University of Example",
      si: "ආදර්ශ විශ්වවිද්‍යාලය"
    },
    description:  {
      en: "Develop, review, and monitor strategic plans and initiatives to support the faculty's academic excellence, institutional growth, and long-term sustainability.",
      si: "පීඨයේ අධ්‍යයන විශිෂ්ටත්වය, සංවර්ධනය සහ දිගුකාලීන තිරසාරභාවය ප්‍රවර්ධනය කිරීමට උපායමාර්ගික වැඩසටහන් සකස් කිරීම, සමාලෝචනය කිරීම සහ ඒවායේ ප්‍රගතිය අධීක්ෂණය කිරීම."
    },
    periodStart: "2018-03",
    periodEnd:   "2023-12",
    precision:   DATE_PRECISIONS[1],
    ongoing:     false,
    sourceUrl:   "https://example.com/experience/coordinator",
    featured:    false,
  },
];

const TEMPLATE_JSON = JSON.stringify(TEMPLATE_ITEMS, null, 2);

const downloadTemplate = () => {
  const blob = new Blob([TEMPLATE_JSON], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "experiences-template.json";
  a.click();
  URL.revokeObjectURL(url);
};

interface NewBulkExperienceFormProps {
  onSuccess: (bulkCreateResponse: BulkCreateExperienceResponse) => void;
}

const NewBulkExperienceForm: FC<NewBulkExperienceFormProps> = ({ onSuccess }) => {
  const t = useTranslations(baseTPath);
  const router = useRouter();
  const { mutate, isPending, error, reset: resetMutation, variables } = useCreateBulkExperiencesMutation();

  const isPreviewing = isPending && variables?.dryRun === true;
  const isImporting  = isPending && variables?.dryRun === false;

  const { files, fileRejections, isDragActive, getRootProps, getInputProps, clearFiles } = useFileUpload({
    maxSize: MAX_FILE_SIZE,
    accept: ['application/json'],
    disabled: isPending,
  });

  const file = files[0] ?? null;

  const [parsed, setParsed] = useState<ParseResult | null>(null);
  const [result, setResult] = useState<BulkCreateExperienceResponse | null>(null);
  const [previewed, setPreviewed] = useState(false);

  const items = parsed && 'items' in parsed ? parsed.items : null;
  const parseError = parsed && 'error' in parsed ? parsed.error : null;

  // Whenever the selected file changes: reset old results, then read + parse it
  useEffect(() => {
    setResult(null);
    setPreviewed(false);
    resetMutation();

    if (!file) {
      setParsed(null);
      return;
    }

    let cancelled = false;
    file
      .text()
      .then((text) => { if (!cancelled) setParsed(parseItems(text)); })
      .catch(() => { if (!cancelled) setParsed({ error: 'readFailed' }); });

    return () => { cancelled = true; };
  }, [file, resetMutation]);

  const run = (dryRun: boolean) => {
    if (!items) return;
    mutate(
      { items, dryRun },
      {
        onSuccess: (response) => {
          setResult(response);
          if (dryRun) {
            setPreviewed(true);
          } else if (response.created > 0) {
            onSuccess(response);
          }
        },
      }
    );
  };

  // TODO: if the response has an error/failed count, also require it to be 0 here
  const canImport = !!items && previewed && !isPending;

  return (
    <div className="d-flex flex-column gap-3">

      <Accordion>
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <i className="bi bi-info-circle me-2" aria-hidden="true" /> {t('formatTitle')}
          </Accordion.Header>
          <Accordion.Body>
            <p className="mb-2">{t('formatIntro')}</p>
            <ul className="small">
              <li>{t('formatRequired')}</li>
              <li>{t('formatOptional')}</li>
              <li>{t('formatCategory', { values: EXPERIENCE_CATEGORIES.join(' | ') })}</li>
              <li>{t('formatPrecision', { values: DATE_PRECISIONS.join(' | ') })}</li>
            </ul>
            <pre
              className="bg-body-tertiary border rounded p-3"
              style={{ maxHeight: 300, overflow: 'auto', fontSize: '0.85rem' }}
            >
              {TEMPLATE_JSON}
            </pre>
            <Button variant="outline-secondary" size="sm" onClick={downloadTemplate}>
              <FontAwesomeIcon icon={faDownload} className="me-2" />
              {t('downloadTemplate')}
            </Button>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      <div
        {...getRootProps({
          className: 'form-control d-flex flex-column align-items-center justify-content-center',
        })}
        style={{ minHeight: 120, cursor: isPending ? 'not-allowed' : 'pointer', padding: '2rem' }}
      >
        <input {...getInputProps()} />
        {isDragActive ? (
          <p className="mb-0">{t('active')}</p>
        ) : (
          <div className="d-flex flex-column align-items-center">
            <i className="bi bi-filetype-json" style={{ fontSize: '3rem' }} aria-hidden="true" />
            <p className="text-center mb-0">{t('idle')}</p>
          </div>
        )}
      </div>

      {/* File rejections (size/type) */}
      {fileRejections.length > 0 && (
        <Alert variant="danger" className="mb-0">
          <Alert.Heading className="mb-2">
            <i className="bi bi-exclamation-circle"></i> {t('fileRejectionTitle')}
          </Alert.Heading>
          {fileRejections.map(({ file: rejected, errors }) => (
            <div key={rejected.name}>
              <strong>{rejected.name}</strong>
              <ul className="mb-0 mt-1">
                {errors.map((e) => (
                  <li key={e.code}>{e.message}</li>
                ))}
              </ul>
            </div>
          ))}
        </Alert>
      )}

      {/* JSON parse problems */}
      {parseError && <Alert variant="danger" className="mb-0">{t(`errors.${parseError}`)}</Alert>}

      {/* Parsed content */}
      {file && items && (
        <div>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <strong>
              {file.name} · {t('itemCount', { count: items.length })}
            </strong>
            <Button variant="outline-secondary" size="sm" onClick={clearFiles} disabled={isPending}>
              {t('clear')}
            </Button>
          </div>
          <pre
            className="bg-body-tertiary border rounded p-3 mb-0"
            style={{ maxHeight: 400, overflow: 'auto', fontSize: '0.85rem' }}
          >
            {JSON.stringify(items, null, 2)}
          </pre>
        </div>
      )}

      {/* Server error */}
      {error && <Alert variant="danger" className="mb-0">{error.message}</Alert>}

      {/* Preview / import result */}
      {result && (
        <Alert variant={result.dryRun ? 'info' : 'success'} className="mb-0">
          <strong>{result.dryRun ? t('previewTitle') : t('importTitle')}</strong>
          <pre className="mb-0 mt-2" style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem' }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </Alert>
      )}

      {/* Actions */}
      <div className="d-flex justify-content-between">
        <div>
          <Button variant="secondary" type="button" onClick={() => router.push('/dashboard/experience')}>
            <i className="bi bi-x me-1"></i> {t('cancel')}
          </Button>
        </div>
        <div className="d-flex gap-3">
          <Button variant="outline-primary" onClick={() => run(true)} disabled={!items || isPending}>
            {isPreviewing ? (
              <Spinner size="sm" className="me-2" />
            ) : (
              <i className="bi bi-eye-fill me-2"></i>
            )}
            {t('preview')}
          </Button>
          <Button variant="success" onClick={() => run(false)} disabled={!canImport}>
            {isImporting ? (
              <Spinner size="sm" className="me-2" />
            ) : (
              <i className="bi bi-upload me-2"></i>
            )}
            {t('import')}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NewBulkExperienceForm;