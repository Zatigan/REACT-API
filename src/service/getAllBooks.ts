export default async function getAllBooks() {
    const URL = "https://openlibrary.org/authors/OL7829294A/works.json?limit=10";

    // const URL = "https://openlibrary.org/search.json?author=stephen+king";

    try {
        const response = await fetch(URL);
        
        if(!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        
        const result = await response.json();

        return result;

    } catch (error) {
        if(error instanceof Error) {
        console.error(error.message);
        }
        return null;
    }
}
