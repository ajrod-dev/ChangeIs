import { useState, useEffect } from "react";
import axios from "axios";
import type { Dog } from "../types/Dog";
const apiUrl = import.meta.env.VITE_DOG_API_URL;

export default function FetchDog() {
  const [image, setImage] = useState<string | null>(null);
  const [breed, setBreed] = useState<string | null>(null); // new state for breed name
  // const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Extracting breed from image URL
const extractBreed = (url: string) => {
  const match = url.match(/breeds\/([^/]+)\//);
  if (!match) return "Unknown breed";
  const breedWithSpaces = match[1].replace(/-/g, " ");

  const capitalizedBreed = breedWithSpaces
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  return capitalizedBreed;
};


  const fetchRandomDog = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get<Dog>(apiUrl);
      const imgUrl = response.data.message;
      setImage(imgUrl);
      // setStatus(response.data.status);
      setBreed(extractBreed(imgUrl)); 
    } catch (err: any) {
      setError(err.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomDog();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!image) return <p>No image found.</p>;

  return (
    <div>
      <h1>Random Dog</h1>
      {breed && <h2>Breed: {breed}</h2>} {}
      <img
        src={image}
        alt="Dog"
        width={350}
        onClick={fetchRandomDog}
        style={{ cursor: "pointer", border: "2px solid #ccc", borderRadius: "8px" }}
        title="Click to fetch a new dog!"
      />
      <p>Click the image for another random dog.</p>
    </div>
  );
}
