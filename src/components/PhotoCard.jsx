export default function PhotoCard({ photo, toggleFav, isFav }) {

  return (

    <div className="bg-white shadow rounded p-3">

      <img
        src={photo.download_url}
        className="w-full h-48 object-cover rounded"
      />

      <div className="flex justify-between mt-2 items-center">

        <p className="text-sm font-semibold">
          {photo.author}
        </p>

        <button
          onClick={() => toggleFav(photo)}
          className="text-xl"
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>

  );

}