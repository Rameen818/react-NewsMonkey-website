import React from 'react';

export default function Newsitems({ title, description, imageUrl, newsUrl, source, publishedAt }) {
  // Agar API se image na aaye to default image show hogi
  const fallbackImage = "https://media.istockphoto.com/id/2259618440/photo/media-concept-tv-video-wall-digital-multiple-television-screens.webp?a=1&b=1&s=612x612&w=0&k=20&c=hdELjaneAhdy8TGw4lEHGoO4K8gYii9Y75aonSAesVs=";

  return (
    <div className="card bg-base-100 w-full h-full border border-base-300 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden rounded-2xl">
      
      {/* Image Section with Zoom Effect */}
      <figure className="relative h-52 w-full overflow-hidden bg-base-200">
        <img
          src={imageUrl || fallbackImage}
          alt={title || "News thumbnail"}
          onError={(e) => { e.target.src = fallbackImage; }}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        
        {/* Optional: News Source Badge (Agar aapke paas source prop hai) */}
        {source && (
          <span className="badge badge-neutral badge-sm absolute top-3 right-3 shadow-md font-medium">
            {source}
          </span>
        )}
      </figure>

      {/* Card Body */}
      <div className="card-body p-5 flex flex-col justify-between grow">
        <div>
          {/* Title: Maximum 2 lines show hongi */}
          <h2 className="card-title text-lg font-bold leading-snug line-clamp-2 mb-2 hover:text-primary transition-colors">
            {title || "No Title Available"}
          </h2>

          {/* Description: Maximum 3 lines show hongi */}
          <p className="text-sm text-base-content/70 line-clamp-3 leading-relaxed">
            {description || "No description available for this news article. Click read more to view the full story."}
          </p>
        </div>

        {/* Footer / Action Area */}
        <div className="card-actions justify-between items-center mt-5 pt-3 border-t border-base-200">
          {/* Date (Agar API se date aa rahi hai) */}
          <span className="text-xs text-base-content/50 font-medium">
            {publishedAt ? new Date(publishedAt).toLocaleDateString() : "Latest News"}
          </span>

          <a
            href={newsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm rounded-lg gap-1 group"
          >
            Read More
            <svg 
              xmlns="http://w3.org" 
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}


