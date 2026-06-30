import { useRef } from 'react';
import './movie_row.css';
import Movie_card from './movie_card';

function Row({ title, movies }) {
    const rowRef = useRef(null);

    const scroll = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollAmount = clientWidth * 0.7; // scroll 70% of screen width
            rowRef.current.scrollTo({
                left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
                behavior: 'smooth'
            });
        }
    }

    return (
        <div className="main_row">
            <h2 className='row_title'>{title}</h2>

            <button className="scroll_btn left" onClick={() => scroll('left')}>&#8249;</button>
            <div className="card" ref={rowRef}>
                {movies.map((movie, index) => {
                    if (!movie || !movie.Poster || movie.Poster === "N/A") return null;
                    return (
                        <Movie_card
                            key={index}
                            title={movie.Title}
                            poster={movie.Poster}
                            imdbID={movie.imdbID}
                        />
                    );
                })}
            </div>
            <button className="scroll_btn right" onClick={() => scroll('right')}>&#8250;</button>
        </div>
    )

}
export default Row;