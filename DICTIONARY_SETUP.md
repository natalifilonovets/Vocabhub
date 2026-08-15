# Quality dictionary setup

VocabHub can use Merriam-Webster's Learner's Dictionary through the serverless
endpoint in `api/dictionary/[word].js`. The API key is never shipped to the
browser or committed to GitHub.

1. Register an application at https://dictionaryapi.com/register/index and
   request the **Learners Dictionary** key.
2. Deploy this repository to Vercel, or deploy only the `api` folder as a
   separate Vercel project.
3. Add the environment variable `MERRIAM_WEBSTER_KEY` in the Vercel project.
4. Optionally set `VOCABHUB_ORIGIN` to the exact GitHub Pages origin, for
   example `https://username.github.io`. If omitted, the endpoint accepts
   requests from any origin.
5. In VocabHub open Settings and enter the endpoint without a trailing word:
   `https://your-project.vercel.app/api/dictionary`.

For commercial use or more than 1,000 requests per day, contact
Merriam-Webster for a licence. Applications using the API must follow their
brand guidelines.
