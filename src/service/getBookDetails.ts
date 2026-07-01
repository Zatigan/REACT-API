export default async function getBookDetails(id: string) {

    const URL = `https://openlibrary.org/works/${id}.json`;
    
    try {
        const response = await fetch(URL);

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const data = await response.json();

        return {
            description:
                typeof data.description === "string"
                    ? data.description
                    : data.description?.value,
            
            firstPublication: data.first_publish_date,

            coverUrl: data.covers?.[0] ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg` : `https://placehold.net/400x400.png`
        };

    } catch (error) {

        if(error instanceof Error) {
            console.error(error.message);
        }
        
        return null;
    }
}

