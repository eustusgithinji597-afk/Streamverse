
/**
 * Converts a generic provider link to an affiliate link.
 *
 * This is a placeholder function. In a real-world scenario, this would involve
 * more complex logic, potentially calling a serverless function to protect
 * sensitive affiliate IDs and logic.
 *
 * @param baseUrl - The original URL from the TMDB API.
 * @param providerName - The name of the provider (e.g., "Netflix", "Amazon Prime Video").
 * @returns The converted affiliate link.
 */
export function convertToAffiliateLink(baseUrl: string, providerName: string): string {
  const providerLower = providerName.toLowerCase();
  let affiliateUrl = baseUrl; // Default to the original URL

  // --- Amazon Prime Video ---
  // Appends your Amazon Associates tag
  if (providerLower.includes('amazon')) {
    const amazonTag = process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG;
    if (amazonTag) {
      try {
        const url = new URL(baseUrl);
        url.searchParams.set('tag', amazonTag);
        affiliateUrl = url.toString();
      } catch (e) {
        // Invalid URL, return original
        return baseUrl;
      }
    }
  }

  // --- Netflix ---
  // Replaces with a full FlexOffers/CJ link, as Netflix doesn't have a simple param-based system
  if (providerLower.includes('netflix')) {
    const netflixLink = process.env.NEXT_PUBLIC_FLEXOFFERS_NETFLIX_URL;
    if (netflixLink) return netflixLink;
  }
  
  // --- Disney+ ---
  if (providerLower.includes('disney')) {
    const disneyLink = process.env.NEXT_PUBLIC_CJ_DISNEYPLUS_URL;
    if (disneyLink) return disneyLink;
  }

  // --- Apple TV / iTunes ---
  if (providerLower.includes('apple')) {
     const appleToken = process.env.NEXT_PUBLIC_APPLE_AFFILIATE_TOKEN;
     if (appleToken) {
        try {
            const url = new URL(baseUrl);
            url.searchParams.set('at', appleToken);
            affiliateUrl = url.toString();
        } catch (e) {
            return baseUrl;
        }
     }
  }
  
  // --- Showmax ---
  if (providerLower.includes('showmax')) {
    const showmaxLink = process.env.NEXT_PUBLIC_IMPACT_SHOWMAX_URL;
    if (showmaxLink) return showmaxLink;
  }

  // You can add more providers here following the same pattern.
  // For example, for Hulu, Peacock, etc.

  // Add a tracking parameter for your own analytics
  try {
    const url = new URL(affiliateUrl);
    url.searchParams.set('utm_source', 'streamverse');
    url.searchParams.set('utm_medium', 'affiliate');
    url.searchParams.set('utm_campaign', 'watch_provider');
    return url.toString();
  } catch (error) {
    // If the URL is invalid for some reason, return the original or modified link
    return affiliateUrl;
  }
}
