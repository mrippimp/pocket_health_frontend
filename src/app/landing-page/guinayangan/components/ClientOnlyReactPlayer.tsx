import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player/youtube"), {
  ssr: false,
});

const ClientOnlyReactPlayer = ({ url }: { url: string }) => {
  return (
    <div className="pt-5 relative">
      <ReactPlayer
        url={url}
        controls={true}
        height="100%"
        width="100%"
        className="top-0 left-0"
      />
    </div>
  );
};

export default ClientOnlyReactPlayer;
