export const presets = [
  {
    id: "instagram-post",
    name: "Instagram Post",
    ratio: "1:1",
    width: 1080,
    height: 1080
  },
  {
    id: "instagram-story",
    name: "Instagram Story",
    ratio: "9:16",
    width: 1080,
    height: 1920
  },
  {
    id: "youtube-thumbnail",
    name: "YouTube Thumbnail",
    ratio: "16:9",
    width: 1280,
    height: 720
  },
  {
    id: "linkedin-post",
    name: "LinkedIn Post",
    ratio: "1.91:1",
    width: 1200,
    height: 627
  }
] as const;
