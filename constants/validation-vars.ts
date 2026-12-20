// --------------- blog post ---------------
export const MIN_BLOG_TITLE_LENGTH = 3;
export const MAX_BLOG_TITLE_LENGTH = 100;

export const MIN_BLOG_SUMMARY_LENGTH = 30;
export const MAX_BLOG_SUMMARY_LENGTH = 400;

export const MIN_BLOG_CONTENT_LENGTH = 50;
export const MAX_BLOG_CONTENT_LENGTH = 5000;

export const MIN_BLOG_DESCRIPTION_LENGTH = 50;
export const MAX_BLOG_DESCRIPTION_LENGTH = 160;

// --------------- course ---------------
export const MIN_COURSE_YEAR = 2010;
export const MAX_COURSE_YEAR = 2030;

export const MIN_COURSE_CODE_LENGTH = 2;
export const MAX_COURSE_CODE_LENGTH = 10;

export const MIN_COURSE_CREDITS = 0;
export const MAX_COURSE_CREDITS = 20;

export const MIN_COURSE_MODE_LENGTH = 4;
export const MAX_COURSE_MODE_LENGTH = 30;

export const MIN_COURSE_TITLE_LENGTH = 3;
export const MAX_COURSE_TITLE_LENGTH = 140;

export const MIN_COURSE_SUBTITLE_LENGTH = 3;
export const MAX_COURSE_SUBTITLE_LENGTH = 140;

export const MIN_COURSE_DESCRIPTION_LENGTH = 3;
export const MAX_COURSE_DESCRIPTION_LENGTH = 5000;

export const MIN_COURSE_LOCATION_LENGTH = 3;
export const MAX_COURSE_LOCATION_LENGTH = 180;

// --------------- quiz ---------------
export const MIN_QUIZ_TITLE_LENGTH = 3;
export const MAX_QUIZ_TITLE_LENGTH = 160;

export const MIN_QUIZ_DESCRIPTION_LENGTH = 3;
export const MAX_QUIZ_DESCRIPTION_LENGTH = 700;

export const MIN_QUIZ_DURATION = 2;
export const MAX_QUIZ_DURATION = 180;

// --------------- mcq ---------------
export const MIN_MCQ_QUESTION_LENGTH = 3;
export const MAX_MCQ_QUESTION_LENGTH = 1000;

export const MAX_MCQ_EXPLANATION_LENGTH = 2000;

// --------------- publication ---------------
export const MIN_PUBLICATION_YEAR = 2010;
export const MAX_PUBLICATION_YEAR = 2040;

export const MIN_PUBLICATION_TITLE_LENGTH = 5;
export const MAX_PUBLICATION_TITLE_LENGTH = 320;

export const MIN_PUBLICATION_SOURCE_LENGTH = 0;
export const MAX_PUBLICATION_SOURCE_LENGTH = 1000;

export const MAX_PUBLICATION_URL_LENGTH = 400;

export const MAX_PUBLICATION_ABSTRACT_LENGTH = 4900;

export const MAX_PUBLICATION_BIBTEX_LENGTH = 4900;

// --------------- research ---------------
export const MIN_RESEARCH_YEAR = 2010;
export const MAX_RESEARCH_YEAR = 2040;

export const MIN_RESEARCH_TITLE_LENGTH = 5;
export const MAX_RESEARCH_TITLE_LENGTH = 320;

export const MIN_RESEARCH_LOCATION_LENGTH = 3;
export const MAX_RESEARCH_LOCATION_LENGTH = 500;

export const MAX_RESEARCH_ABSTRACT_LENGTH = 4900;

export const MAX_RESEARCH_URL_LENGTH = 400;

// --------------- award ---------------
export const MIN_AWARD_TITLE_LENGTH = 3;
export const MAX_AWARD_TITLE_LENGTH = 250;

export const MIN_AWARD_DESCRIPTION_LENGTH = 3;
export const MAX_AWARD_DESCRIPTION_LENGTH = 950;

export const MIN_AWARD_YEAR = 2008;
export const MAX_AWARD_YEAR = 2040;

export const MAX_AWARD_CO_RECIPIENTS = 20;
export const MAX_AWARD_CO_RECIPIENT_NAME_LENGTH = 140;

export const MAX_AWARD_URL_LENGTH = 450;

// --------------- book ---------------
export const MIN_BOOK_TITLE_LENGTH        = 2;
export const MAX_BOOK_TITLE_LENGTH        = 500;

export const MIN_BOOK_DESCRIPTION_LENGTH  = 2;
export const MAX_BOOK_DESCRIPTION_LENGTH  = 1000;

export const MIN_BOOK_CONTENT_LENGTH      = 2;
export const MAX_BOOK_CONTENT_LENGTH      = 5000;

export const MIN_BOOK_PUBLISHED_YEAR      = 1900;
export const MAX_BOOK_PUBLISHED_YEAR      = new Date().getFullYear();

export const MAX_BOOK_AUTHORS             = 10;
export const MAX_BOOK_AUTHOR_NAME_LENGTH  = 200;

export const MAX_BOOK_SUBJECTS            = 10;
export const MAX_BOOK_SUBJECT_LENGTH      = 100;

export const MAX_BOOK_TAGS                = 20;
export const MAX_BOOK_TAG_LENGTH          = 50;

export const MAX_BOOK_URL_LENGTH          = 500;

export const MAX_BOOK_ISBN_LENGTH         = 20;
export const MAX_BOOK_EDITION_LENGTH      = 100;

export const MAX_BOOK_IMAGE_SIZE          = 5 * 1024 * 1024; // 5MB
export const MAX_BOOK_IMAGES              = 15;
export const MAX_BOOK_FILE_SIZE           = 15 * 1024 * 1024; // 15MB

// --------------- media contribution ---------------
export const MIN_MEDIA_CONTRIBUTION_TITLE_LENGTH       = 2;
export const MAX_MEDIA_CONTRIBUTION_TITLE_LENGTH       = 500;

export const MIN_MEDIA_CONTRIBUTION_DESCRIPTION_LENGTH = 2;
export const MAX_MEDIA_CONTRIBUTION_DESCRIPTION_LENGTH = 1000;

export const MIN_MEDIA_CONTRIBUTION_CONTENT_LENGTH     = 2;
export const MAX_MEDIA_CONTRIBUTION_CONTENT_LENGTH     = 5000;

export const MIN_MEDIA_CONTRIBUTION_PUBLISHED_DATE     = new Date(2010, 0, 1);
export const MAX_MEDIA_CONTRIBUTION_PUBLISHED_DATE     = new Date();

export const MAX_MEDIA_CONTRIBUTION_AUTHORS            = 10;
export const MAX_MEDIA_CONTRIBUTION_AUTHOR_NAME_LENGTH = 200;

export const MAX_MEDIA_CONTRIBUTION_TOPICS             = 10;
export const MAX_MEDIA_CONTRIBUTION_TOPIC_LENGTH       = 100;

export const MIN_MEDIA_CONTRIBUTION_DURATION_SECONDS   = 5;

export const MAX_MEDIA_CONTRIBUTION_URL_LENGTH         = 500;

export const MAX_MEDIA_CONTRIBUTION_IMAGE_SIZE         = 5 * 1024 * 1024; // 5MB
export const MAX_MEDIA_CONTRIBUTION_IMAGES             = 10;
export const MAX_MEDIA_CONTRIBUTION_FILE_SIZE          = 15 * 1024 * 1024; // 15MB

// --------------- experience ---------------
export const MAX_EXPERIENCE_DESCRIPTION_LENGTH = 1000;
export const MAX_EXPERIENCE_TEXT_LENGTH        = 1000;
export const MAX_EXPERIENCE_URL_LENGTH         = 500;
