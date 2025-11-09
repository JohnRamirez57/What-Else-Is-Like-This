import { useState } from "react";
import axios from "axios";

export const useSearchSimilarShows = () => {
  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(null);

  const searchSimilarShows = async (queryValue, queryType = "") => {
    const proxyURL = `http://localhost:5000/api/tastedive`;
    console.log("Now searching")
    setIsLoading(true);
    setIsError(null);
    if (!queryValue.trim()) {
      setIsLoading(false);
      // setShows([]);
      return;
    }
    try {
      const params = {
        q: queryValue,
        info: 1,
        limit: 15
      };

      if (queryType && queryType.trim()) {
        params.type = queryType;
      }
      // console.log("Trying: " + proxyURL + "\nWith params: ", {params})
      const resp = await axios.get(proxyURL, { params });
      setShows(resp.data.similar?.results || []);
    } catch (err) {
      setIsError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return { shows, isLoading, isError, searchSimilarShows };
};
