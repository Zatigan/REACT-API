import { useEffect, useState } from "react";
import getAllBooks from "../service/getAllBooks";
import { Link } from "react-router";

interface bookProps {
    key: string;
    title: string;
    covers?: number[];
}

export default function booksLists() {

    const [booksList, setBooksList] = useState<bookProps[]>([]);

    useEffect(() => {
        getAllBooks()
        .then((response) => setBooksList(response.entries))
    }, []);

    return (
        <>
            <h1>Les livres de Stephen King !!!</h1>
            <ul className="booksList">
                {booksList.map((book) => {

                    const coverId = book.covers?.[0];

                    const bookCover = coverId ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg` : `https://placehold.co/150x200`;

                    return <li key={book.key} className="book">
                        <Link to={`/book/${book.key.split("/works/").pop()}`}
                            state={{ title: book.title, author: "Stephen King" }}>
                        <img src={bookCover} alt="Couverture du livre" />
                        <p>{book.title}</p>
                        </Link>
                        </li>;
                })}
            </ul>
        </>
    );
};