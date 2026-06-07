import { useState } from 'react';

function Movies() {
  const [movies, setMovies] = useState([]);
  const [singleMovie, setSingleMovie] = useState(null);

  const API = 'http://localhost:3001/movies';

  const getAllMovies = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setMovies(data));
  };

  const getMovieById = () => {
    fetch(`${API}/3`)
      .then((res) => res.json())
      .then((data) => setSingleMovie(data));
  };

  const addMovie = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        const maxId =
          data.length > 0 ? Math.max(...data.map((m) => Number(m.id))) : 0;

        const newMovie = {
          id: String(maxId + 1),
          title: 'Nowy film',
          year: 2024,
          watched: false,
        };

        return fetch(API, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newMovie),
        });
      })
      .then(() => {
        getAllMovies();
      });
  };

  const updateMovie = () => {
    const updatedMovie = {
      id: '5',
      title: 'Zmieniony film',
      year: 2020,
      watched: true,
    };

    fetch(`${API}/5`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedMovie),
    }).then(() => {
      getAllMovies();
    });
  };

  const deleteMovie = () => {
    fetch(`${API}/2`, {
      method: 'DELETE',
    }).then(() => {
      getAllMovies();
    });
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <button onClick={getAllMovies}>Pobierz wszystkie</button>
        <button onClick={getMovieById}>Pobierz ID 3</button>
        <button onClick={addMovie}>Dodaj nowy</button>
        <button onClick={updateMovie}>Zmień ID 5</button>
        <button onClick={deleteMovie}>Usuń ID 2</button>
      </div>

      <div>
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{
              border: '1px solid black',
              margin: '10px',
              padding: '10px',
            }}
          >
            <h3>{movie.title}</h3>
            <p>{movie.year}</p>
          </div>
        ))}
      </div>

      {singleMovie && (
        <div
          style={{
            marginTop: '20px',
            border: '2px solid blue',
            padding: '10px',
          }}
        >
          <h2>Pojedynczy film (ID 3)</h2>
          <h3>{singleMovie.title}</h3>
          <p>{singleMovie.year}</p>
        </div>
      )}
    </div>
  );
}
export default Movies;
