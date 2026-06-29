import {Routes, Route} from "react-router";
import {BooksList} from "../components/bookslist";
import {Book} from "../components/book";

export default function Router() {
    return (
        <Routes>
            <Route path="/" element={<BooksList />} />
            <Route path="/book/:id" element={<Book />} /> 
        </Routes>
    )
}