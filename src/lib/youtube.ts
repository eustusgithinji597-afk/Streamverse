const YOUTUBE_API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

interface YouTubeVideoResponse {
  items: Array<{
    id: string;
    status: {
      privacyStatus: string;
      embeddable: boolean;
    };
    snippet: {
      title: string;
      description: string;
    };
  }>;
}

export async function validateYouTubeVideo(videoId: string): Promise<boolean> {
  if (!YOUTUBE_API_KEY) {
    console.warn('YouTube API key not configured');
    return true; // Fallback to assuming valid if no key
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?id=${videoId}&key=${YOUTUBE_API_KEY}&part=status,snippet`
    );

    if (!response.ok) {
      console.error('YouTube API error:', response.status);
      return false;
    }

    const data: YouTubeVideoResponse = await response.json();

    if (!data.items || data.items.length === 0) {
      return false; // Video not found
    }

    const video = data.items[0];

    // Check if video is embeddable and not private
    return video.status.embeddable && video.status.privacyStatus !== 'private';
  } catch (error) {
    console.error('Error validating YouTube video:', error);
    return false;
  }
}