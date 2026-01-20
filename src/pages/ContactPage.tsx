import { FC, useState } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import { createMessageInitiatedAction } from "../redux/slice/messagesSlice";
import { messagesLoadingSelector } from "../redux/selectors/messagesSelector";
import Input from "../components/Input";
import Button from "../components/Button";
import Loading from "../components/Loading";

const ContactPage: FC<ReduxProps> = ({ loading, sendMessage }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim())
      return;

    sendMessage({ message: { name, email, subject, message } });
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section className="max-w-3xl mx-auto p-8 bg-white">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Contact Me</h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Have a project in mind or want to discuss an opportunity? Feel free to
          reach out.
        </p>
      </div>

      {submitted && !loading && (
        <p className="mb-6 text-green-600 text-center font-medium">
          Your message has been sent successfully.
        </p>
      )}

      {loading ? (
        <Loading className="h-48" />
      ) : (
        <div className="space-y-6">
          <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full rounded-md border-2 px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="text-center">
            <Button onClick={handleSubmit}>Send Message</Button>
          </div>
        </div>
      )}
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  loading: messagesLoadingSelector(state),
});

const mapDispatchToProps = {
  sendMessage: createMessageInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(ContactPage);
