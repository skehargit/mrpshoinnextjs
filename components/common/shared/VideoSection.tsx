import { FC } from 'react';

interface VideoSectionProps {
  title: string;
  description: string;
  videoType: 'youtube' | 'testimonial';
  youtubeUrl?: string;
  testimonialComponent?: React.ComponentType;
}

const VideoSection: FC<VideoSectionProps> = ({
  title,
  description,
  videoType,
  youtubeUrl,
  testimonialComponent: TestimonialComponent
}) => {
  return (
    <div className="py-16 md:py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {title}
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {description}
        </p>
      </div>
      <div className="max-w-4xl mx-auto">
        {videoType === 'youtube' && youtubeUrl ? (
          <div className="aspect-video bg-gray-100 rounded-xl shadow-lg overflow-hidden relative">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={youtubeUrl}
              title="Product walkthrough"
              loading="lazy"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : videoType === 'testimonial' && TestimonialComponent ? (
          <TestimonialComponent />
        ) : (
          <div className="aspect-video bg-gray-100 rounded-xl shadow-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#dd8e27] rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <p className="text-gray-600">Video content</p>
              <p className="text-sm text-gray-500 mt-1">Coming soon</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoSection;
