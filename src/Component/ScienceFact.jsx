import { useState, useEffect } from 'react'
// useState pour gérer les états (livres, chargement, erreurs)
// useEffect pour déclencher une action quand le composant se monte

function BookList({ subject = "science", limit = 10, title = "Livres de Sciences" }) {
    // BookList à les props ->
    // subject = sujet des livres
    // limit = nombre de livres à récupérer
    // title = titre affiché dans la page

    // État pour stocker les livres récupérés depuis l'API
    const [books, setBooks] = useState([]);
    // État pour savoir si la requête est en cours (affichage d'un loader)
    const [loading, setLoading] = useState(true); 
    // État pour stocker un message d'erreur si la requête échoue
    const [error, setError] = useState(null); 

    // Fonction qui sert pour récupérer les livre via l'API
    async function getBooks() {
        // On active le chargement (Loading)
        setLoading(true);
        // Réinitialise l'erreur avant la requête
        setError(null);

        try {
            // Un offset ramdom (aléatoire) set à obtenir des livres différents à chaque clic
            const randomOffset = Math.floor(Math.random() * 100);
            // Appelle l'API (Open Library) avec le sujet, le nombre de livres et l'offset
            const res = await fetch(
            `https://openlibrary.org/subjects/${subject}.json?limit=${limit}&offset=${randomOffset}`
            );
            // Si la requête échoue, on génère une erreur
            if (!res.ok) throw new Error("Erreur lors du chargement des livres");
            // transforme la réponse en .json
            const data = await res.json();
            // Maj de l'état books avec la liste des livres récupérés
            setBooks(data.works);
        } catch (error) {
            // Si erreur, Maj de l'état error
            setError(error.message);
        } finally {
            // Désactive le chargement (loading) que la requête réussisse ou échoue
            setLoading(false);
        }
    }
        // Au montage du composant, récupère automatiquement des livres
        useEffect(() => {
            getBooks();
        }, []);
        // Message pendant le chargement
        if (loading) return <p>Chargement...</p>;
        // Message d'erreur si la requête échoue
        if (error) return <p>{error}</p>;

        return (
            <>
                <div>
                    {/* Prop title */}
                    <h1>{title}</h1>
                    <ul>
                        {books.map((book) => (
                            <li key={book.key}>{book.title}</li>
                        ))}
                    </ul>
                    {/* Bouton pour rafraichir la liste */}
                    <button onClick={getBooks}>Nouvelles facts
                    </button>
                </div>
            </>
        );
}

export default BookList;

