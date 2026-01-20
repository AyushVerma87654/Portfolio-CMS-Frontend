import { FC, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import {
  testimonialsMapSelector,
  testimonialsLoadingSelector,
} from "../redux/selectors/testimonialsSelector";
import { fetchTestimonialsInitiatedAction } from "../redux/slice/testimonialsSlice";
import Loading from "../components/Loading";

const TestimonialsPage: FC<ReduxProps> = ({
  testimonials,
  loading,
  fetchTestimonials,
}) => {
  useEffect(() => {
    !testimonials[0]?.id && fetchTestimonials();
  }, []);

  if (loading) return <Loading className="h-96" />;

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 text-center">
      <h1 className="text-4xl font-bold mb-16">Testimonials</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="border rounded-xl p-6 shadow hover:shadow-lg transition"
          >
            {t.imageUrl && (
              <img
                src={t.imageUrl}
                className="w-24 h-24 rounded-full mx-auto object-cover"
              />
            )}
            <h2 className="mt-4 font-semibold">{t.name}</h2>
            <p className="text-sm text-gray-500">{t.designation}</p>
            <p className="mt-4 text-gray-700 text-sm">{t.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  testimonials: testimonialsMapSelector(state),
  loading: testimonialsLoadingSelector(state),
});

const mapDispatchToProps = {
  fetchTestimonials: fetchTestimonialsInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(TestimonialsPage);
