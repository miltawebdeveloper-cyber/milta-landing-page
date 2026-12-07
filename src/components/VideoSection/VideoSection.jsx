import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import VideoFrame from '../ui/VideoFrame';
import { video } from '../../data/content';
import './VideoSection.css';

/**
 * 2. Video: tilts flat and grows as it scrolls into view.
 * Hidden until a video is added (`video.src` in content.js).
 */
export default function VideoSection() {
  return video.src ? <VideoStage /> : null;
}

function VideoStage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  return (
    <section className="video-section" id="video" ref={ref}>
      <div className="container video-section__inner">
        <motion.div className="video-section__frame" style={{ rotateX, scale }}>
          <VideoFrame src={video.src} poster={video.poster} />
        </motion.div>
      </div>
    </section>
  );
}
