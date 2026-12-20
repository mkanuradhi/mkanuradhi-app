"use client";
import React from 'react';
import { useRouter } from '@/i18n/routing';
import { BulkCreateExperienceResponse } from '@/interfaces/i-experience';
import NewBulkExperienceForm from './new-bulk-experience-form';

const NewBulkExperienceFormContainer = () => {
  const router = useRouter();

  const handleSuccess = (bulkCreateResponse: BulkCreateExperienceResponse) => {
    router.push(`/dashboard/experience/`);
  };

  return <NewBulkExperienceForm onSuccess={handleSuccess} />;
};

export default NewBulkExperienceFormContainer;