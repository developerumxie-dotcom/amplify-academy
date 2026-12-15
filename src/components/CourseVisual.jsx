const COURSE_IMAGES = {
  dm: 'images/courses/course-1-dm.jpg',
  cc: 'images/courses/course-2-cc.jpg',
  ve: 'images/courses/course-3-ve.jpg',
  bd: 'images/courses/course-4-bd.jpg',
  ai: 'images/courses/course-5-ai.jpg',
  wf: 'images/courses/course-6-wf.jpg',
  ec: 'images/courses/course-7-ec.jpg',
  af: 'images/courses/course-8-af.jpg',
};

/**
 * Colorful 16:9 3D course artwork for each course card and popup banner.
 */
export default function CourseVisual({ id, alt = '', className = '' }) {
  const src = COURSE_IMAGES[id];
  if (!src) return null;

  return (
    <div className={`cvis ${className}`} aria-hidden={alt ? undefined : true}>
      <img src={`${import.meta.env.BASE_URL}${src}`} alt={alt} loading="lazy" />
    </div>
  );
}
