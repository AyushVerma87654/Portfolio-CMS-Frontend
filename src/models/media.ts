export type Media = {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  createdAt: string;
  updatedAt: string;
};

export type Medias = Record<string, Media>;
export type MediaMap = Media[];

export enum MediaFileType {
  IMAGE = "image",
  VIDEO = "video",
  PDF = "pdf",
  DOCUMENT = "document",
  SPREADSHEET = "spreadsheet",
  PRESENTATION = "presentation",
  TEXT = "text",
  OTHER = "other",
}
