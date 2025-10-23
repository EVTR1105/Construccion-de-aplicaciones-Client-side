import React, { useEffect, useState } from "react";
import { Button, Modal } from "antd";
import { GetDetails } from "../API/TvShows-ShowDetails";
import "../CSS/TvShowsDetails.css";

type detailsProp = {
  det: any;
};

const TvShowsDetail: React.FC<detailsProp> = ({ det }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [details, setDetails] = useState<any>([]);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (isModalOpen) {
      const fetchData = async () => {
        try {
          const response = await GetDetails(det.id);
          setDetails(response.tvShow);
        } catch (error) {
          console.error(error);
        }
      };
      fetchData();
    }
  }, [isModalOpen, det.id]);

  return (
    <>
      <Button className="tvshow-modal-button" onClick={showModal}>
        Detalles
      </Button>

      <Modal
        className="tvshow-modal"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        width={1200}
        key={det.id}
      >
        <h2 className="modal-title">{det.name}</h2>

        <div className="modal-top">
          <div className="modal-image">
            <img src={details.image_path} alt={det.name} />
          </div>
          <div className="modal-content">
            <p>
              <strong>Permalink:</strong>{" "}
              <a href={det.url} target="_blank">
                {det.permalink}
              </a>
            </p>
            <p>
              <strong>Start Date:</strong> {det.start_date}
            </p>
            <p>
              <strong>End Date:</strong> {det.end_date || "N/A"}
            </p>
            <p>
              <strong>Country:</strong> {det.country}
            </p>
            <p>
              <strong>Network:</strong> {det.network}
            </p>
            <p>
              <strong>Status:</strong> {det.status}
            </p>
            <p>
              <strong>Rating:</strong> {details.rating}⭐
            </p>
            <div className="modal-genres-list">
              <strong>Genres:</strong>
              {details.genres?.map((genre: string, index: number) => (
                <h3 key={index} data-genre={genre.toLowerCase()}>
                  {genre}
                </h3>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-description">{details.description}</div>

        <div className="modal-images-list">
          {details.pictures?.map((img: string, index: number) => (
            <img key={index} src={img} />
          ))}
        </div>
      </Modal>
    </>
  );
};

export default TvShowsDetail;
