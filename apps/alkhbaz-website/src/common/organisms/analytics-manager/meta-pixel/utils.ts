const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

const init = () => {
  window.fbq('init', META_PIXEL_ID ?? '');
};

const pageView = () => {
  window.fbq('track', 'PageView');
};

const event = (name: string, options: any) => {
  window.fbq('track', name, options);
};

export const MetaPixelUtils = { META_PIXEL_ID, init, pageView, event };
