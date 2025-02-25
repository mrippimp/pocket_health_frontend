"use client";

const NavBar = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="flex items-center justify-end gap-5">
      <button
        onClick={() => scrollToSection("message-corner")}
        className="text-sm"
      >
        Message Corner
      </button>
      <button
        onClick={() => scrollToSection("featured-video")}
        className="text-sm"
      >
        Featured Video
      </button>
      <button
        onClick={() => scrollToSection("featured-content")}
        className="text-sm"
      >
        Featured Content
      </button>
      <button onClick={() => scrollToSection("faq")} className="text-sm">
        FAQ
      </button>
      <button
        onClick={() => scrollToSection("quick-links")}
        className="text-sm"
      >
        Quick Links
      </button>
      {/* <Link href="#message-corner" className="text-sm">
        Message Corner
      </Link>
      <Link href="#featured-video" className="text-sm">
        Featured Video
      </Link>
      <Link href="#featured-content" className="text-sm">
        Featured Content
      </Link>
      <Link href="#faq" className="text-sm">
        FAQ
      </Link>
      <Link href="#quick-links" className="text-sm">
        Quick Links
      </Link> */}
    </div>
  );
};

export default NavBar;
