'use client';

import { useTranslations } from 'next-intl';

import { Breadcrumb, FeatureHighlights, Title, DownloadBanner, Media } from '@/common';
import { Link } from '@navigation';

import { AboutSection } from './AboutSection';
import { GetComponentProps } from '@/helpers/types-utils';

export const About = ({
  whyUsData,
  downloadBanner,
}: {
  whyUsData: GetComponentProps<typeof FeatureHighlights>['data'];
  downloadBanner: GetComponentProps<typeof DownloadBanner>['data'];
}) => {
  const t = useTranslations('about');
  const items = [
    {
      title: t('home'),
      url: '/',
      active: false,
    },
    {
      title: t('about'),
      url: '/about-us',
      active: true,
    },
  ];
  return (
    <div className='w-ful'>
      <Media
        type='video'
        sources={[
          {
            src: 'https://alkhbaz.totplatform.net/assets/videos/about-video-banner.mp4',
            type: 'video/mp4',
            label: 'HD',
          },
        ]}
        config={{
          loop: true,
          muted: true,
          autoplay: true,
          allowPause: false,
          objectFit: 'cover',
        }}
        className='w-full max-h-[450px]'
      />
      <div className='container'>
        <Breadcrumb linkTag={Link} items={items} className='container mt-6' />
        <Title title={t('about')} />
        <div className='flex flex-col gap-7 mb-10 mt-5'>
          <AboutSection
            title={{
              title: t('ourStory'),
              wrapperClassName: 'justify-start',
            }}
            image={{ src: '/images/about/about-1.webp', align: 'end' }}
            content={{
              wrapperClassName: 'py-10 h-fit',
              content: (
                <div className='flex flex-col gap-7 mt-5'>
                  <p>{t('ourStoryContent')}</p>
                  <p>{t('ourStoryContent2')}</p>
                  <p>{t('ourStoryContent3')}</p>
                </div>
              ),
            }}
            wrapperClassName='mt-3'
          />
          <AboutSection
            title={{
              title: t('ourMessage'),
              wrapperClassName: 'justify-start',
            }}
            image={{ src: '/images/about/about-2.webp', align: 'start' }}
            content={{
              wrapperClassName: 'py-10 h-fit',
              content: (
                <div className='flex flex-col gap-7 mt-5'>
                  <p>{t('ourMessageContent')}</p>
                  <Title
                    title={t('ourMission')}
                    wrapperClassName='justify-start'
                    className='text-black'
                  />
                  <p>{t('ourMissionContent')}</p>
                </div>
              ),
            }}
            wrapperClassName='mt-3'
          />
          <AboutSection
            title={{
              title: t('customerReview'),
              wrapperClassName: 'justify-start',
            }}
            video={{
              type: 'video',
              sources: [
                {
                  src: 'https://alkhbaz.totplatform.net/assets/videos/alkhbaz-review.mp4',
                  type: 'video/mp4',
                  label: 'HD',
                },
              ],
              align: 'end',
            }}
            content={{
              wrapperClassName: 'py-10 h-fit',
              content: (
                <div className='flex flex-col gap-7 mt-5'>
                  <p>{t('customerReviewContent')}</p>
                </div>
              ),
            }}
            wrapperClassName='mt-3'
          />
          <FeatureHighlights data={whyUsData} />
          {/* <DownloadBanner data={downloadBanner} /> */}
        </div>
      </div>
    </div>
  );
};
