// Contact Page JavaScript

function showVideo() {
  const videoContainer = document.getElementById("video-container");
  const video = document.getElementById("funVideo");

  // Add show class for animation
  videoContainer.classList.add("show");

  // Play video
  video.play().catch(function (error) {
    console.log("Auto-play was prevented:", error);
    // Video will still be shown, user can click play manually
  });
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Add event listener to show video button
  const showVideoBtn = document.getElementById("show-video-btn");

  if (showVideoBtn) {
    showVideoBtn.addEventListener("click", showVideo);
  }
});
