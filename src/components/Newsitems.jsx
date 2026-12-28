import React from 'react';

export default function Newsitems({ title, description, imageUrl, newsUrl, source, publishedAt }) {
  // Alag-alag default news images ki list (taake har card par mukhtalif image aaye)
  const fallbackImages = [
    "https://media.istockphoto.com/id/1350663727/photo/female-leading-interview-with-journalists-outside.webp?a=1&b=1&s=612x612&w=0&k=20&c=u8icgcYEX7r3yBxbnIeJ9l7iWO2Di5OAl3W2DbSh944=",
    "https://images.unsplash.com/photo-1684323750753-ddeb888f825a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1791538271676-4262a0c7375c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1579532536935-619928decd08?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1650234083211-f1feaf324d4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://media.istockphoto.com/id/2230248718/photo/man-director-and-producer-with-green-screen-for-scene-playback-action-or-recording-in-studio.webp?a=1&b=1&s=612x612&w=0&k=20&c=CWXe-E4gONgdEyUgtekiG2BA1aXXRFo5yPeDn1IlNlk=",
    "https://images.unsplash.com/photo-1593449044719-ea9688bb8706?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  ];

  // Har news ke title ki length ke hisaab se list mein se alag image chunne ke liye
  const imageIndex = title ? title.length % fallbackImages.length : 0;
  const fallbackImage = fallbackImages[imageIndex];

  // Agar imageUrl khali ho ya "None" likha ho to alag fallbackImage use karein
  const finalImage = imageUrl && imageUrl !== "None" && imageUrl.trim() !== "" ? imageUrl : fallbackImage;

  return (
    <div className="card bg-base-100 w-full h-full border border-base-300 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden rounded-2xl">
      
      {/* Image Section with Zoom Effect */}
      <figure className="relative h-52 w-full overflow-hidden bg-base-200">
        <img
          src={finalImage}
          alt={title || "News thumbnail"}
          onError={(e) => {
            e.target.onerror = null; // Infinite loop se bachne ke liye
            e.target.src = fallbackImage;
          }}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        
        {/* Optional: News Source Badge (Agar aapke paas source prop hai) */}
        {source && (
          <span className="badge badge-neutral badge-sm absolute top-3 right-3 shadow-md font-medium max-w-[130px] truncate block">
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
