import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./CmsPage.css";

const BASE_URL = "https://sevaramjewellers.com/sevaramjwellers/api";

export default function CmsPage() {
  const { id } = useParams();
  const [cmsPageData, setCmsPageData] = useState(null);
  const [cmsLoading, setCmsLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/cms-pages/${id}`)
      .then((res) => {
        setCmsPageData(res.data);
      })
      .catch(() => setCmsPageData(null))
      .finally(() => setCmsLoading(false));
  }, [id]);

  if (cmsLoading) {
    return <div id="cms-loading">Loading...</div>;
  }

  if (!cmsPageData) {
    return <div id="cms-not-found">Page not found</div>;
  }

  return (
    <section id="cms-page-root">
      <h1 className="cms-page-title">{cmsPageData.title}</h1>

      <div
        className="cms-page-content"
        dangerouslySetInnerHTML={{ __html: cmsPageData.content }}
      />
    </section>
  );
}
