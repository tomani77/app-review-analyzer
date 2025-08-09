# App Review Analyzer

This project is a web service that analyzes user reviews for mobile applications from the Google Play Store. It scrapes reviews, summarizes them using a large language model (Ollama), and provides a detailed analysis of the feedback.

## Features

*   **Scrape Reviews:** Fetches user reviews for a given Android app ID from the Google Play Store.
*   **Summarize Reviews:** Generates a comprehensive analysis of the scraped reviews, including sentiment, key themes, strengths, weaknesses, and actionable recommendations.

## Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd app-review-analyzer
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

## Usage

1.  Start the server:
    ```bash
    node server.js
    ```
2.  The API server will be running at `http://localhost:5000`.

## API Endpoints

### Scrape Reviews

*   **URL:** `/api/scrape_reviews`
*   **Method:** `POST`
*   **Body:**
    ```json
    {
      "app_id": "com.example.app"
    }
    ```
*   **Description:** Scrapes the latest reviews for the specified `app_id`.
*   **Success Response:**
    *   **Code:** 200 OK
    *   **Content:** A JSON array of review objects.
*   **Error Response:**
    *   **Code:** 400 Bad Request if `app_id` is not provided.
    *   **Code:** 404 Not Found if no reviews are found.
    *   **Code:** 500 Internal Server Error for any other errors.

### Summarize Reviews

*   **URL:** `/api/summarize_reviews`
*   **Method:** `POST`
*   **Body:**
    ```json
    [
      {
        "userName": "John Doe",
        "score": 5,
        "text": "This app is amazing!"
      },
      {
        "userName": "Jane Smith",
        "score": 1,
        "text": "This app is terrible."
      }
    ]
    ```
*   **Description:** Summarizes the provided array of review objects.
*   **Success Response:**
    *   **Code:** 200 OK
    *   **Content:**
        ```json
        {
          "summary": "Generated summary of the reviews."
        }
        ```
*   **Error Response:**
    *   **Code:** 400 Bad Request if no reviews are provided.
    *   **Code:** 500 Internal Server Error for any other errors.

## Dependencies

*   [cors](https://www.npmjs.com/package/cors): For enabling Cross-Origin Resource Sharing.
*   [express](https://www.npmjs.com/package/express): A minimal and flexible Node.js web application framework.
*   [google-play-scraper](https.www.npmjs.com/package/google-play-scraper): For scraping app information and reviews from the Google Play Store.
*   [node-fetch](https://www.npmjs.com/package/node-fetch): For making HTTP requests.
