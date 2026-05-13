const YOUTUBE_API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

interface YouTubeVideoResponse {
  items: Array<{
    id: string;
    status: {
      privacyStatus: 'public' | 'private' | 'unlisted';
      embeddable: boolean;
    };
    snippet: {
      title: string;
      description: string;
    };
  }>;
}

export async function validateYouTubeVideo(
  videoId: string
): Promise<boolean> {
  if (!YOUTUBE_API_KEY) {
    console.warn('YouTube API key not configured');

    // Fallback: assume valid to avoid breaking UX
    return true;
  }

  try {
    const url = new URL(
      'https://www.googleapis.com/youtube/v3/videos'
    );

    url.searchParams.set('id', videoId);
    url.searchParams.set('key', YOUTUBE_API_KEY);
    url.searchParams.set('part', 'status');

    const response = await fetch(url.toString());

    if (!response.ok) {
      console.error(
        'YouTube API error:',
        response.status
      );
      return false;
    }

    const data: YouTubeVideoResponse =
      await response.json();

    const video = data.items?.[0];

    if (!video) {
      return false;
    }

    // STRICT embeddability check
    return (
      video.status.embeddable === true &&
      video.status.privacyStatus === 'public'
    );
  } catch (error) {
    console.error(
      'Error validating YouTube video:',
      error
    );
    return false;
  }
}