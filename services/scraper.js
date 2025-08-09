
import gplay from 'google-play-scraper';

export const scrapeReviews = async (app_id) => {
    console.log(`Scraping reviews for app ID: ${app_id}`);

    let allReviews = [];
    let token = null;
    const maxPages = 10;
    const reviewsPerPage = 100;

    for (let i = 0; i < maxPages; i++) {
        console.log(`Fetching page ${i + 1}...`);

        const result = await gplay.reviews({
            appId: app_id,
            lang: 'en',
            country: 'us',
            sort: gplay.sort.NEWEST,
            num: reviewsPerPage,
            paginate: true,
            nextPaginationToken: token
        });

        allReviews = allReviews.concat(result.data);

        if (!result.nextPaginationToken) {
            console.log(`No more pages to fetch. Total reviews: ${allReviews.length}`);
            break;
        }
        token = result.nextPaginationToken;
    }

    return allReviews;
};
