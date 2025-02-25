import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player/youtube"), {
  ssr: false,
});

const ClientOnlyReactPlayer = ({ url }: { url: string }) => {
  return (
    <div className="flex pt-5">
      <ReactPlayer url={url} controls={true} height={500} width={900} />
    </div>
  );
};

export default ClientOnlyReactPlayer;
