import { Image } from '@tot/ui';
import { Link } from '@navigation';

export interface FooterNavSectionProps {
  isLastSection?: boolean;
  title: string;
  section: {
    title: string;
    links: {
      label: string;
      url: string;
    }[];
  };
}

export const FooterNavSection = ({ section, isLastSection, title }: FooterNavSectionProps) => {
  return (
    <div className='flex flex-col gap-4'>
      <h3 className='font-bold text-xl text-[#211452BF]'>{title}</h3>
      <div className='flex flex-col gap-3 w-fit'>
        {section.links.map((link, linkIndex) =>
          isLastSection ? (
            <Link
              key={linkIndex}
              href={link.url as any}
              target='_blank'
              className='font-bold flex items-center gap-1 text-[#292E35]'
            >
              <Image
                src={'/images/footer/icons/location.svg'}
                alt={link.label}
                width={24}
                height={24}
              />
              {link.label}
            </Link>
          ) : (
            <Link key={linkIndex} href={link.url as any} className='font-bold text-[#292E35]'>
              {link.label}
            </Link>
          ),
        )}
      </div>
    </div>
  );
};
