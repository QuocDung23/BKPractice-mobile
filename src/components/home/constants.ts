const COURSE_ILLUSTRATIONS = [
  { source: require("../../../assets/images/home/oop.png"), prominent: false },
  {
    source: require("../../../assets/images/home/programming.png"),
    prominent: true,
  },
  {
    source: require("../../../assets/images/home/data-structures.png"),
    prominent: false,
  },
  {
    source: require("../../../assets/images/home/discrete-structures.png"),
    prominent: false,
  },
] as const;

export function getCourseIllustration(
  courseId: string,
): (typeof COURSE_ILLUSTRATIONS)[number] {
  const stableIndex =
    Array.from(courseId).reduce(
      (total, character) => total + character.charCodeAt(0),
      0,
    ) % COURSE_ILLUSTRATIONS.length;
  return COURSE_ILLUSTRATIONS[stableIndex];
}
