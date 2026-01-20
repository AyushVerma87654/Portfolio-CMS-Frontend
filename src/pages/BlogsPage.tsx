import { FC, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import {
  blogsMapSelector,
  blogsLoadingSelector,
} from "../redux/selectors/blogsSelector";
import { fetchBlogsInitiatedAction } from "../redux/slice/blogsSlice";
import Loading from "../components/Loading";

const BlogsPage: FC<ReduxProps> = ({ blogs, loading, fetchBlogs }) => {
  useEffect(() => {
    !blogs[0]?.id && fetchBlogs();
  }, []);

  if (loading) return <Loading className="h-96" />;

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 text-center">
      <h1 className="text-4xl font-bold mb-16">Blog</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            {blog.coverImageUrl && (
              <img
                src={blog.coverImageUrl}
                className="w-64 h-64 mx-auto object-cover"
              />
            )}

            <div className="p-6">
              <h2 className="text-xl font-semibold">{blog.title}</h2>
              <p className="text-sm text-gray-600 mt-2">{blog.category}</p>
              <p className="text-gray-700 mt-4 text-sm line-clamp-3">
                {blog.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  blogs: blogsMapSelector(state),
  loading: blogsLoadingSelector(state),
});

const mapDispatchToProps = {
  fetchBlogs: fetchBlogsInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(BlogsPage);
