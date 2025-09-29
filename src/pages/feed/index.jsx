import { useEffect, useState } from "react";
import api from "../../utils/api";
import SkeletonLoader from "../../component/loader/skeleton-loader";
import Error from "../../component/error";
import Shorts from "../../component/shorts";
import Card from "../../component/card";
import { useSearchParams } from "react-router-dom";

const Feed = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const url = !category
    ? "/home"
    : category === "trending"
    ? "/trending"
    : `/search?query=${category}`;

  console.log(category);
  useEffect(() => {
    setLoading(true);
    api
      .get(url)
      .then((res) => setData(res.data.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  const shorts = data.filter((item) => item.type == "shorts_listing");
  const videos = data.filter((item) => item.type == "video");

  return (
    <div className="page ">
      <div>
        {loading ? (
          <SkeletonLoader />
        ) : error ? (
          <Error message={error} />
        ) : (
          <div className="space-y-8 ">
            {shorts[0] && <Shorts shortList={shorts[0]} />}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-6 scrollbar-hide">
              {videos.map((item, key) => (
                <Card video={item} key={key} />
              ))}
            </div>
            {shorts[1] && <Shorts shortList={shorts[1]} />}
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
