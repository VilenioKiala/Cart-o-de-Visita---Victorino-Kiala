import React, { useState } from "react";
import ImageShow from "./ImageShow";

type PortfolioWorkCardProps = {
  image: string;
  title: string;
  workType: string;
  description: string;
};

export default function PortfolioWorkCard({
  image,
  title,
  workType,
  description,
}: PortfolioWorkCardProps) {
  const [showImage, setShowImage] = useState(false);

  return (
    <>
      <ImageShow src={image} show={showImage} setShow={setShowImage} />
      <div className="w-full flex flex-col gap-y-2 relative">
        <div className="bg-[#253881] text-sm text-white p-2 absolute top-1 right-2 opacity-80">
          {workType}
        </div>
        <button
          onClick={() => setShowImage(true)}
          style={{ backgroundImage: `url(${image})` }}
          className="cursor-pointer pointer h-44 bg-cover bg-center w-full rounded-xl hover:scale-90 transition-all"
        />
        <div className="flex flex-col gap-y-2 text-white">
          <div className="flex flex-col gap-y-1">
            <h3 className="text-lg font-semibold">{title}</h3>
          </div>
          <p className="opacity-80">{description}</p>
        </div>
      </div>
    </>
  );
}
