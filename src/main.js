import eastLondonImageUrl from "url:../img/east-london-print-makers.jpg";
import harlemImageUrl from "url:../img/harlem-capital.png";
import whatAHowlerImageUrl from "url:../img/what-a-howler.jpg";
import theHordernImageUrl from "url:../img/the-hodern.jpg";
import hotPmoImageUrl from "url:../img/hot-pmo.webp";
import coachHubImageUrl from "url:../img/coachhub.jpeg";

const image = document.querySelector("#portfolio-image");
const projectLinks = [...document.querySelectorAll("[data-hover-image]")];
const projectList = projectLinks[0]?.closest("ul");

if (image && projectList && projectLinks.length) {
  const portrait = {
    src: image.getAttribute("src"),
    alt: image.alt,
  };
  const projectImages = {
    "east-london": {
      src: eastLondonImageUrl,
      alt: "A printmaker working in the East London Printmakers studio",
    },
    harlem: {
      src: harlemImageUrl,
      alt: "The Harlem Capital team",
    },
    "what-a-howler": {
      src: whatAHowlerImageUrl,
      alt: "Football team in a huddle",
    },
    "the-hordern": {
      src: theHordernImageUrl,
      alt: "Concert crowd at The Hordern",
    },
    "hot-pmo": {
      src: hotPmoImageUrl,
      alt: "HotPMO project spreadsheet displayed on a computer",
    },
    coachhub: {
      src: coachHubImageUrl,
      alt: "Two people talking during a coaching session",
    }
  };

  Object.values(projectImages).forEach(({ src }) => {
    const preload = new Image();
    preload.src = src;
  });

  let hoveredProjectLink = null;
  let focusedProjectLink = null;

  function updateImage() {
    const activeLink = hoveredProjectLink || focusedProjectLink;
    const nextImage = activeLink
      ? projectImages[activeLink.dataset.hoverImage]
      : portrait;

    if (!nextImage) return;

    image.src = nextImage.src;
    image.alt = nextImage.alt;
  }

  projectList.addEventListener("pointerleave", () => {
    hoveredProjectLink = null;
    updateImage();
  });

  projectLinks.forEach((link) => {
    link.addEventListener("pointerenter", () => {
      hoveredProjectLink = link;
      updateImage();
    });

    link.addEventListener("focus", () => {
      focusedProjectLink = link;
      updateImage();
    });

    link.addEventListener("blur", () => {
      if (focusedProjectLink === link) focusedProjectLink = null;
      updateImage();
    });
  });
}
