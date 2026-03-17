import { FileSizeType } from './constants';
import MIMETypes from './mime-types';

const getFileExtension = (fileName: string) => {
  const regex = /\.\w{3,4}($|\?)/;
  const matchResult = fileName.match(regex);
  return matchResult?.[0] || null;
};

const getFileIcon = (
  fileNameOrContentType: string | '.file' | '',
): { icon: string; type: 'FOLDER' | 'FILE' | 'DOCUMENT' | 'IMG' | 'VIDEO' | 'AUDIO' } => {
  const keyword = fileNameOrContentType.toLocaleLowerCase();
  const ext = getFileExtension(keyword)?.toLocaleLowerCase() || '';

  switch (true) {
    case ext === '' && keyword === '':
      return { icon: 'ri-folder-2-fill text-warning', type: 'FOLDER' };
    case ext === '.file':
      return { icon: 'ri-file-fill text-primary', type: 'FILE' };
    case MIMETypes.documents.word.some(x => `.${x.name}` === ext || x.template === keyword):
      return { icon: 'ri-file-text-fill text-secondary', type: 'DOCUMENT' };
    case MIMETypes.documents.text.some(x => `.${x.name}` === ext || x.template === keyword):
      return { icon: 'ri-file-text-fill text-primary', type: 'DOCUMENT' };
    case MIMETypes.documents.pdf.some(x => `.${x.name}` === ext || x.template === keyword):
      return { icon: 'ri-file-pdf-fill text-danger', type: 'DOCUMENT' };
    case MIMETypes.documents.excel.some(x => `.${x.name}` === ext || x.template === keyword):
      return { icon: 'ri-file-excel-fill text-success', type: 'DOCUMENT' };
    case MIMETypes.media.image.some(x => `.${x.name}` === ext || x.template === keyword):
      return { icon: 'ri-gallery-fill text-success', type: 'IMG' };
    case MIMETypes.media.video.some(x => `.${x.name}` === ext || x.template === keyword):
      return { icon: 'ri-film-fill text-warning', type: 'VIDEO' };
    case MIMETypes.media.audio.some(x => `.${x.name}` === ext || x.template === keyword):
      return { icon: 'ri-volume-up-fill text-secondary', type: 'AUDIO' };
    default:
      return { icon: 'ri-folder-2-fill text-warning', type: 'FOLDER' };
  }
};

const formatBytes = (bytes: number, decimals = 2) => {
  if (!+bytes) return { value: 0, sizeType: FileSizeType.B };

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes: Array<keyof typeof FileSizeType> = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return { value: parseFloat((bytes / Math.pow(k, i)).toFixed(dm)), sizeType: FileSizeType[sizes[i]] };
};

export const Utils = {
  getFileExtension,
  getFileIcon,
  formatBytes,
};
