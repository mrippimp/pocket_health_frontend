import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player/youtube"), {
  ssr: false,
});

const ClientOnlyReactPlayer = ({ url }: { url: string }) => {
  return (
    <div className="pt-[56.25%] relative">
      <ReactPlayer
        url={url}
        controls={true}
        width="100%"
        height="100%"
        className="top-0 left-0 absolute"
      />
    </div>
  );
};

export default ClientOnlyReactPlayer;
