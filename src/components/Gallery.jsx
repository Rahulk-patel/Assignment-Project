import { useState, useReducer, useMemo, useCallback } from "react";

import useFetchPhotos from "../hooks/useFetchPhotos";
import SearchBar from "./SearchBar";
import PhotoCard from "./PhotoCard";

import { favouritesReducer, initialState } from "../reducer/favouritesReducer";

export default function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    initialState
  );

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  const filteredPhotos = useMemo(() => {

    return photos.filter(photo =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );

  }, [photos, search]);

  const toggleFav = (photo) => {

    dispatch({
      type: "TOGGLE_FAV",
      payload: photo
    });

  };

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (

    <div className="p-6">

      <SearchBar search={search} setSearch={handleSearch} />

      <div className="grid gap-6
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-4">

        {filteredPhotos.map(photo => (

          <PhotoCard
            key={photo.id}
            photo={photo}
            toggleFav={toggleFav}
            isFav={favourites.some(f => f.id === photo.id)}
          />

        ))}

      </div>

    </div>

  );

}