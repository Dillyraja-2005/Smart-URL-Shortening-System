import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [originalUrl, setOriginalUrl] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    try {
      const res = await API.get("/url/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUrls(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createUrl = async () => {
    if (!originalUrl) {
      alert("Enter URL");
      return;
    }

    try {
      await API.post(
        "/url/create",
        { originalUrl },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOriginalUrl("");
      fetchUrls();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>URL Shortener Dashboard</h1>

      <input
        type="text"
        placeholder="Enter URL"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
      />

      <button onClick={createUrl}>Create Short URL</button>

      <hr />

      {urls.map((url) => (
        <div key={url._id}>
          <p>
            <b>Original URL:</b> {url.originalUrl}
          </p>

          <p>
            <b>Short URL:</b> http://localhost:5000/{url.shortCode}
          </p>

          <p>
            <b>Clicks:</b> {url.clicks}</p>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Dashboard;