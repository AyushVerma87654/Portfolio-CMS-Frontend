import { FC, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import {
  servicesMapSelector,
  servicesLoadingSelector,
} from "../redux/selectors/servicesSelector";
import { fetchServicesInitiatedAction } from "../redux/slice/servicesSlice";
import Loading from "../components/Loading";

const ServicesPage: FC<ReduxProps> = ({ services, loading, fetchServices }) => {
  useEffect(() => {
    !services[0]?.id && fetchServices();
  }, []);

  if (loading) return <Loading className="h-96" />;

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 text-center">
      <h1 className="text-4xl font-bold mb-16">Services</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service) => (
          <div
            key={service.id}
            className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            {service.imageUrl && (
              <img
                src={service.imageUrl}
                className="w-64 h-64 mx-auto object-cover"
              />
            )}

            <div className="p-6">
              <h2 className="text-xl font-semibold">{service.title}</h2>
              <p className="text-gray-700 mt-4 text-sm">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  services: servicesMapSelector(state),
  loading: servicesLoadingSelector(state),
});

const mapDispatchToProps = {
  fetchServices: fetchServicesInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(ServicesPage);
