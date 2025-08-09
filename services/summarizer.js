
import { getSummary } from '../repositories/summarizerRepository.js';

export const summarizeReviews = async (reviews) => {
    const startTime = new Date();
    console.log(`Summarize reviews call started at: ${startTime.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })} (IST)`);

    console.log(`Summarizing ${reviews.length} reviews...`);

    const reviewText = reviews.map(r => `User: ${r.userName}, Rating: ${r.score}/5, Review: ${r.text}`).join('|');

    const prompt = `"Act as an expert app store analyst. Your task is to provide a holistic and actionable analysis of user reviews and ratings for a mobile application, based on the provided text data. Your output should be structured into the following sections: Overall Sentiment and User Satisfaction, which summarizes the general sentiment (positive, negative, mixed) and correlates it with the average star rating; Key Themes and Categories, which identifies the top 5-7 most frequently mentioned topics (e.g., bugs, UI, performance) and provides a summary of user feedback for each; Strengths (What Users Love), which lists the top 3-5 positive aspects with illustrative quotes; Weaknesses and Pain Points (What Needs Fixing), which prioritizes the top 3-5 critical issues and describes the specific problems; Feature Requests, which lists the most common suggestions for improvement; and finally, Actionable Recommendations, which provides 3-4 clear, prioritized recommendations for the development team based on the analysis. Please ensure the analysis is clear, specific, and actionable.".
                  Reviews:${reviewText}`;

    try {
        const summary = await getSummary(prompt);

        console.log("returning Summary.........")
        const endTime = new Date();
        const duration = (endTime - startTime) / 1000; // in seconds
        console.log(`Summarize reviews call finished at: ${endTime.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })} (IST). Duration: ${duration} seconds.`);
        return summary;

    } catch (error) {
        const endTime = new Date();
        const duration = (endTime - startTime) / 1000; // in seconds
        console.error(`An error occurred during summarization: ${error.message}`);
        console.log(`Summarize reviews call failed at: ${endTime.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })} (IST). Duration: ${duration} seconds.`);
        throw error;
    }
};
