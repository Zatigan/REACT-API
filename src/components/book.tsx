import { useEffect, useState } from "react";
import getBookDetails from "../service/getBookDetails";
import { useParams, useLocation } from "react-router";

interface Book {
    description?: string;
    firstPublication?: string;
    coverUrl: string;
}

export default function displayBook() {
    // récupération de l'id du livre afin de pouvoir requêter les infos plus tard
    
    const {id} = useParams<{id: string}>();
    const location = useLocation();
    const [bookDetails, setBookDetails] = useState<Book | null>(null);

    useEffect(() => {
        // Gestion d'un id manquant ou incorrect
        if(!id) return;

        getBookDetails(id)
            .then((response) => {
                setBookDetails(response);
            })
    }, [id]);

    const {title, author} = location.state || {};

    return (
        <>
            <article>
                <img src={bookDetails?.coverUrl} alt={`Couverture de ${title}`} />
                <h2>{title}</h2>
                <p>de {author}</p>
                <p>{bookDetails?.description ?? "Pas de description disponible pour cet ouvrage."}</p>    
                <p>Première publication : {bookDetails?.firstPublication ?? "Inconnue"}</p>
            </article>
        </>
    )
}

// https://openlibrary.org/works/OL45022819W.json => description, sujet, infos générales
// https://openlibrary.org/books/OL7353617M.json => nbre de pages, année de publication, isbn

