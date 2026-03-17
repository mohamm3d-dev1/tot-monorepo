'use client';
import { motion } from 'motion/react';
import { Image } from '@tot/ui';
import { Media, Title } from '@/common';
import { GetComponentProps } from '@/helpers/types-utils';
interface IAboutSectionProps {
  title: GetComponentProps<typeof Title>;
  image?: GetComponentProps<typeof Image> & { align?: 'start' | 'end' };
  video?: GetComponentProps<typeof Media> & { align?: 'start' | 'end' };
  wrapperClassName?: string;
  content: {
    content: React.ReactNode;
    wrapperClassName?: string;
  };
}
export const AboutSection = ({
  title,
  image,
  wrapperClassName,
  content,
  video,
}: IAboutSectionProps) => {
  const animateContent =
    (video || image) && (image?.align === 'start' || video?.align === 'start') ? -200 : 600;
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-hidden ${wrapperClassName}`}>
      {image && image?.align === 'start' && (
        <motion.div
          initial={{ opacity: 0, x: 600 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Image imgClassName='rounded-lg' {...image} />
        </motion.div>
      )}
      {video && video?.align === 'start' && <Media {...video} />}
      <motion.div
        initial={{ opacity: 0, x: animateContent }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className={`bg-primary/7 rounded-lg p-4 ${content.wrapperClassName}`}>
          <Title {...title} />
          {content.content}
        </div>
      </motion.div>
      {video && video?.align === 'end' && (
        <motion.div
          initial={{ opacity: 0, x: -200 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Media {...video} />
        </motion.div>
      )}
      {image && image?.align === 'end' && (
        <motion.div
          initial={{ opacity: 0, x: -200 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Image imgClassName='rounded-lg' {...image} />
        </motion.div>
      )}
    </div>
  );
};
