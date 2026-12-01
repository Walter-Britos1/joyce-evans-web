export const getCloudinaryImage = (url, options = {}) => {
  if (!url) return '';

  const { width = null, quality = 'auto', format = 'auto' } = options;

  let transformation = '';

  if (width) {
    transformation += `w_${width},`;
  }

  if (quality) {
    transformation += `q_${quality},`;
  }

  if (format) {
    transformation += `f_${format},`;
  }

  transformation = transformation.replace(/,$/, '');

  return url.replace('/upload/', `/upload/${transformation}/`);
};

export const getFashionThumbnail = (url) => {
  return getCloudinaryImage(url, {
    width: 1000,
    quality: 'auto',
    format: 'auto',
  });
};

export const getFashionFullscreen = (url) => {
  return getCloudinaryImage(url, {
    width: 2500,
    quality: 'auto',
    format: 'auto',
  });
};
