
document.addEventListener("DOMContentLoaded", function() {

    const mediaElements = document.querySelectorAll(
        "img, video, audio"
    );
    
const mediaInput = document.getElementById("mediaInput");
const mediaGallery = document.getElementById("mediaGallery");

mediaInput.addEventListener("change", function() {

    const files = Array.from(mediaInput.files);

    files.forEach(function(file) {

        const card = document.createElement("div");
        card.className = "media-card";

        const title = document.createElement("h3");
        title.textContent = file.name;

        const mediaURL = URL.createObjectURL(file);

        let mediaElement;

        if (file.type.startsWith("image/")) {

            mediaElement = document.createElement("img");
            mediaElement.src = mediaURL;

        } else if (file.type.startsWith("video/")) {

            mediaElement = document.createElement("video");
            mediaElement.src = mediaURL;
            mediaElement.controls = true;

        } else if (file.type.startsWith("audio/")) {

            mediaElement = document.createElement("audio");
            mediaElement.src = mediaURL;
            mediaElement.controls = true;

        } else {

            alert("Format media tidak didukung!");
            URL.revokeObjectURL(mediaURL);
            return;

        }

        card.appendChild(title);
        card.appendChild(mediaElement);

        mediaGallery.appendChild(card);

    });

    mediaInput.value = "";

});


    mediaElements.forEach(function(media) {

        media.addEventListener("error", function() {
            console.error(
                "Media gagal dimuat:",
                media.currentSrc || media.src
            );
        });

        media.addEventListener("loadeddata", function() {
            console.log("Media berhasil dimuat");
        });

    });

    console.log("MEDIA LAB berhasil dijalankan!");

});
