import { FC, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import { mediaMapSelector } from "../redux/selectors/mediaSelector";
import { fetchMediaInitiatedAction } from "../redux/slice/mediaSlice";

const MediaPage: FC<ReduxProps> = ({ media, fetchMedia }) => {
  useEffect(() => {
    if (!media[0]?.id) fetchMedia();
  }, []);

  return (
    <section className="max-w-6xl mx-auto p-8 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-center">Media</h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {media.map((m) => (
          <a
            key={m.id}
            href={m.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block border rounded-lg overflow-hidden shadow hover:shadow-lg transition focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            {m.fileType.startsWith("image") ? (
              <img
                src={m.fileUrl}
                alt={m.fileName}
                className="w-48 h-48 object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-48 bg-gray-100 text-gray-700 font-medium">
                {m.fileName}
              </div>
            )}

            <div className="p-4 text-center text-sm text-gray-600">
              {m.fileType.toUpperCase()} File
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  media: mediaMapSelector(state),
});

const mapDispatchToProps = {
  fetchMedia: fetchMediaInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(MediaPage);
