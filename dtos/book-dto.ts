import { BookAuthorRole, BookIsbnFormat, BookLanguage } from "@/enums/book-enums";
import { LocalizedString } from "@/types/locale.types";

export interface BookAuthorDto {
  name: LocalizedString;
  role: BookAuthorRole;
  profileUrl?: string;
}

export interface BookPublisherDto {
  name: LocalizedString;
  address: LocalizedString;
  webUrl?: string;
}

export interface BookIsbnDto {
  format: BookIsbnFormat;
  value: string;
}

export interface BookPriceDto {
  amount:   number;
  currency: string;
}

export interface CreateBookDto {
  title:       LocalizedString;
  titleOriginal: string;
  subtitle?:   LocalizedString;
  subtitleOriginal?: string;
  description: LocalizedString;
  content:     LocalizedString;
  subjects:    LocalizedString[];
  authors:     BookAuthorDto[];
  writtenLang: BookLanguage;

  publisher:     BookPublisherDto;
  publishedYear: number;
  edition?:      string;
  isbns?:        BookIsbnDto[];
  pages?:        number;
  tags:          string[];
  price?:        BookPriceDto,
  audiences?:    LocalizedString[];
  dimensions?:   LocalizedString;

  buyLink?:      string;
  kindleLink?:   string;
  featured:      boolean;
  displayOrder?: number;
}

export interface UpdateBookAuthorDto {
  id:          string;
  name:        LocalizedString;
  role:        BookAuthorRole;
  profileUrl?: string;
}

export interface UpdateBookPreviewImageDto {
  id:           string;
  caption?:     LocalizedString;
  displayOrder: number;
}

export interface UpdateBookDto {
  title:       LocalizedString;
  titleOriginal: string;
  subtitle?:   LocalizedString;
  subtitleOriginal?: string;
  description: LocalizedString;
  content:     LocalizedString;
  subjects:    LocalizedString[];
  authors:     UpdateBookAuthorDto[];
  writtenLang: BookLanguage;

  publisher:     BookPublisherDto;
  publishedYear: number;
  edition?:      string;
  isbns?:        BookIsbnDto[];
  pages?:        number;
  tags:          string[];
  price?:        BookPriceDto,
  audiences?:    LocalizedString[];
  dimensions?:   LocalizedString;

  buyLink?:       string;
  kindleLink?:    string;
  featured:       boolean;
  displayOrder?:  number;
  previewImages?: UpdateBookPreviewImageDto[];

  v: number;    // always required — never optional
}

export interface ActivationBookDto {
  status: string;
}
